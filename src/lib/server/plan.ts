/**
 * The smith's plan — a 30-day forging schedule laid down on a workpiece.
 * Reservoir returns dated actions + milestones as JSON; zod validates and
 * clamps them into the window. When the reservoir is dark the ledger plans
 * instead: weekly strike readings until the metal is readable.
 */
import { z } from 'zod';
import { addAction, addMilestone, getGoal, listGoals } from './goals.ts';
import { reservoirChat, type ChatMsg } from './reservoir.ts';
import { stamp } from './db.ts';
import type { GoalDetail } from '#lib/forge/types.ts';

const DAY = 86400000;
const itemSchema = z.object({
	title: z.string().trim().min(3).max(140),
	date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});
const planSchema = z.object({
	actions: z.array(itemSchema).max(6).default([]),
	milestones: z.array(itemSchema).max(3).default([])
});

const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

function inWindow(date: string, from: number, to: number): boolean {
	const d = new Date(`${date}T12:00:00.000Z`).getTime();
	return d >= from && d <= to;
}

function brief(g: GoalDetail): string {
	const ms = g.milestones.map((m) => `${m.completed ? 'done' : 'open'} · ${m.title}${m.targetDate ? ` (${m.targetDate})` : ''}`).join('\n');
	const open = g.actions.filter((a) => !a.completed).map((a) => `${a.title}${a.dueDate ? ` (${a.dueDate})` : ''}`).join('\n');
	return `Workpiece: ${g.title} — ${g.description}
Category: ${g.category} · ${g.unit ? `${g.current}${g.unit} of ${g.target}${g.unit}` : `at ${g.progress}%`} · quench day ${g.dueDate || 'unset'}
Milestones:
${ms || 'none'}
Open actions:
${open || 'none'}`;
}

function dedupe(g: GoalDetail, title: string): boolean {
	const key = title.toLowerCase().slice(0, 40);
	return !g.actions.some((a) => a.title.toLowerCase().startsWith(key));
}

export async function forgePlan(goalId: string, stagger = 0): Promise<{ source: 'smith' | 'ledger'; actions: number; milestones: number }> {
	const g = getGoal(goalId);
	if (!g) return { source: 'ledger', actions: 0, milestones: 0 };

	const from = Date.now() + DAY;
	const to = Date.now() + 30 * DAY;
	let created = { actions: 0, milestones: 0 };

	try {
		const messages: ChatMsg[] = [
			{
				role: 'system',
				content: `You are the Smith of GoalForge, planning the next 30 days of work on one workpiece.
Return ONLY json: {"actions":[{"title","date"}],"milestones":[{"title","date"}]}.
Rules: dates are YYYY-MM-DD strictly within ${iso(from)} and ${iso(to)}. At most 6 actions, at most 3 milestones.
Actions are concrete weekly moves sized to one sitting (posting cadence, training sessions, budget moves, build chunks).
Milestones are checkpoints that genuinely belong inside this window — do not restate open milestones already on the bench.
Never restate or re-date an item already listed below.`
			},
			{ role: 'user', content: `Today is ${iso(Date.now())}.\n${brief(g)}` }
		];
		const raw = await reservoirChat(messages, { maxTokens: 800, json: true, temperature: 0.4 });
		const plan = planSchema.parse(JSON.parse(raw));
		for (const m of plan.milestones.filter((m) => inWindow(m.date, from, to) && dedupe(g, m.title))) {
			addMilestone(g.id, m.title, m.date, 'smith');
			created.milestones++;
		}
		for (const a of plan.actions.filter((a) => inWindow(a.date, from, to) && dedupe(g, a.title))) {
			addAction(g.id, a.title, a.date, 'smith');
			created.actions++;
		}
		if (created.actions + created.milestones > 0) {
			stamp('plan', `The smith laid down ${created.actions + created.milestones} moves`, `30-day schedule on ${g.title}`, g.id);
			return { source: 'smith', ...created };
		}
	} catch {
		// dark reservoir or bad json → the ledger plans below
	}

	// Ledger fallback — weekly readings; honest and useful without the model.
	// Staggered by goal so they don't stack on one day.
	for (let w = 1; w <= 4; w++) {
		const date = iso(Date.now() + (w * 7 + stagger) * DAY);
		if (dedupe(g, `week ${w} — log a fresh reading`)) {
			addAction(g.id, `week ${w} — log a fresh reading on ${g.title}`, date, 'smith');
			created.actions++;
		}
	}
	if (created.actions > 0) stamp('plan', 'The ledger laid down weekly readings', `Reservoir dark — schedule on ${g.title}`, g.id);
	return { source: 'ledger', ...created };
}

export async function forgeMonthPlan(): Promise<{ source: 'smith' | 'ledger'; actions: number; milestones: number }> {
	let total = { actions: 0, milestones: 0 };
	let usedSmith = false;
	for (const [i, g] of listGoals().filter((g) => g.status === 'active').entries()) {
		const r = await forgePlan(g.id, i);
		total.actions += r.actions;
		total.milestones += r.milestones;
		if (r.source === 'smith') usedSmith = true;
	}
	return { source: usedSmith ? 'smith' : 'ledger', ...total };
}
