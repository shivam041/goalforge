/**
 * The smith's plan — a 30-day forging schedule laid down on a workpiece.
 * Reservoir returns dated actions + milestones as JSON; zod validates and
 * clamps them into the window. When the reservoir is dark the ledger plans
 * instead: weekly strike readings until the metal is readable.
 */
import { z } from 'zod';
import { addAction, addMilestone, deleteOpenMilestones, getGoal, listGoals } from './goals.ts';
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

const yearPlanSchema = z.object({
	milestones: z.array(itemSchema).max(12).default([])
});

/**
 * The smith's year plan — names the actual projects and skills for a
 * monthly-cadence workpiece (or checkpoints for any other goal), weighted:
 * genuinely interesting > popular/seasonal in that month > the owner's taste
 * (read from the other workpieces on the rack). Struck milestones are kept;
 * only open ones are re-laid. Returns 'ledger' without changes when the
 * reservoir is dark — taste picks are not fabricated.
 */
export async function forgeYearPlan(goalId: string): Promise<{ source: 'smith' | 'ledger'; milestones: number }> {
	const g = getGoal(goalId);
	if (!g) return { source: 'ledger', milestones: 0 };

	const others = listGoals()
		.filter((o) => o.id !== g.id && o.status !== 'completed')
		.map((o) => `${o.title} — ${o.description}`)
		.join('\n');
	const doneMonths = g.milestones.filter((m) => m.completed).length;
	const dueMonth = (g.dueDate || iso(Date.now() + 364 * DAY)).slice(0, 7);
	const startMonth = g.startDate.slice(0, 7);
	const previous = g.milestones
		.filter((m) => !m.completed)
		.map((m) => m.title)
		.join('\n');

	try {
		const messages: ChatMsg[] = [
			{
				role: 'system',
				content: `You are the Smith of GoalForge, laying down the year's hammer falls for one workpiece.
Return ONLY json: {"milestones":[{"title","date"}]}.
Rules: one entry per month from ${startMonth} through ${dueMonth} inclusive; date is the 28th of that month, YYYY-MM-DD.
${doneMonths} months are already struck — name entries for the remaining months only, continuing the count.
For a monthly build+learn goal each title names a concrete project and a concrete skill:
"Month N (Mon) — <project>: learn <skill>".

Projects: each month pick a fresh, specific project — the kind of thing you'd find in a trending GitHub
repo or built around a newly released tool, model, API or gadget. Vary wildly across months: web apps,
CLI toys, bots, generative art, hardware builds, data scrapes, games, local-AI hacks. No two months
alike. Everything must be free to build or need only cheap hardware (Raspberry Pi, ESP32, Arduino,
a $30 sensor — name it in the title when hardware is involved). Nothing requiring subscriptions,
paid APIs, cloud credits, or expensive gear.

Skills: the skill is a TALENT — a real-world ability you could demonstrate to another person at the
end of the month, not a tech topic. It must NOT be a programming language, framework, protocol, API,
or software concept — those are banned as skills (the project already exercises tech).
Skills must be USEFUL — something that pays off in daily life, health, money, or work — not novelty
party tricks (no pen spinning, cardistry, cup stacking, coin rolls, whip cracking, dice tricks).
Think: touch typing at 90wpm, speed reading, public speaking, negotiation, storytelling, basic first
aid and CPR, knife skills and a signature dish, sketching and visual note-taking, photography
composition, video editing, conversational phrases in a new language, memory-palace technique,
meditation and breathwork, proper running form, strength and mobility fundamentals, sewing and
mending, basic home repair, personal-finance and investing literacy, chess fundamentals,
reading sheet music, a clean handstand. The test: could you show it to a friend, and would your
life be slightly better for having it? "WebSockets" fails, "speed reading" passes.
Reachable to a showable level in one month.

Weight the picks: most of all make them genuinely interesting; then what is popular or seasonal
that month (Hacktoberfest in October, Advent of Code in December, new-year habits in January,
new tech releases that landed recently); lastly, loosely, what suits the owner given the other
workpieces on the rack — do not force the fit.
For any other goal, each title is a real checkpoint that month.
Previous suggestions for this workpiece are listed below — the owner asked for new ones,
so every project AND every skill must be entirely different. No repeats, no near-variants.`
			},
			{
				role: 'user',
				content: `Today is ${iso(Date.now())}.\n${brief(g)}\n\nOther workpieces on the rack:\n${others || 'none'}\n\nPrevious suggestions (do not repeat):\n${previous || 'none'}`
			}
		];
		const raw = await reservoirChat(messages, { maxTokens: 1500, json: true, temperature: 0.8 });
		const plan = yearPlanSchema.parse(JSON.parse(raw));
		const from = Date.now();
		const to = g.dueDate ? parseDateEnd(g.dueDate) : Date.now() + 366 * DAY;
		const picked = plan.milestones.filter((m) => inWindow(m.date, from - 31 * DAY, to) && dedupe(g, m.title));
		if (picked.length === 0) return { source: 'ledger', milestones: 0 };
		deleteOpenMilestones(g.id);
		picked.forEach((m) => addMilestone(g.id, m.title, m.date, 'smith'));
		stamp('plan', `The smith re-laid ${picked.length} hammer falls`, `Year plan on ${g.title}`, g.id);
		return { source: 'smith', milestones: picked.length };
	} catch {
		return { source: 'ledger', milestones: 0 };
	}
}

const parseDateEnd = (d: string): number => new Date(`${d}T12:00:00.000Z`).getTime();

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
