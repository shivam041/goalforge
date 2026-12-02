/**
 * The smith's counsel — Reservoir-backed with an honest heuristic fallback.
 * When no key is issued or the gateway is down, the smith still answers;
 * the reply just comes from the ledger instead of the model.
 */
import { addCounsel, getGoal } from './goals.ts';
import { predictions, streakDays, verdict } from './derive.ts';
import { reservoirChat, type ChatMsg } from './reservoir.ts';
import type { GoalDetail } from '#lib/forge/types.ts';

const PERSONA = `You are the Smith of GoalForge — a working blacksmith who reads goals as workpieces in a forge.
Voice: terse, warm, practical. Forge vocabulary (heat, strike, temper, quench, stock) used sparingly — never kitschy.
You give concrete advice: what to do next, in what size, by when. Never flatter. Never give lists longer than 3 items.
Keep replies under 90 words unless the user asks for detail.`;

function goalBrief(g: GoalDetail): string {
	const ms = g.milestones.map((m) => `${m.completed ? '✓' : '○'} ${m.title}`).join('; ');
	const open = g.actions.filter((a) => !a.completed).map((a) => a.title).join('; ');
	return `Workpiece: ${g.title} (${g.category})
Status: ${g.status} · temperature ${g.progress}° · ${g.unit ? `${g.current}${g.unit} of ${g.target}${g.unit}` : `at ${g.progress}%`}
Due: ${g.dueDate || 'unset'} · struck since ${g.startDate}
Milestones: ${ms || 'none'}
Open actions: ${open || 'none'}`;
}

export async function counsel(goalId: string, userMessage: string): Promise<string> {
	const goal = getGoal(goalId);
	if (!goal) throw new Error('no_goal');

	addCounsel(goalId, 'user', userMessage);
	const history = goal.counsel.slice(-8).map((c) => ({ role: c.role, content: c.message }));
	const messages: ChatMsg[] = [
		{ role: 'system', content: `${PERSONA}\n\n${goalBrief(goal)}` },
		...history,
		{ role: 'user', content: userMessage }
	];

	let reply: string;
	try {
		reply = await reservoirChat(messages, { maxTokens: 500 });
		if (!reply) throw new Error('empty_reply');
	} catch {
		reply = fallbackReply(goal, userMessage);
	}
	addCounsel(goalId, 'assistant', reply);
	return reply;
}

/** Heuristic reply when the gateway is dark — still grounded in real data. */
function fallbackReply(g: GoalDetail, _msg: string): string {
	const open = g.actions.filter((a) => !a.completed);
	const next = g.milestones.find((m) => !m.completed);
	if (g.progress >= 100) return `${g.title} is quenched — the bar is off the anvil. The only counsel left is to name the next workpiece.`;
	if (next) {
		return `The ledger reads ${g.progress}° on ${g.title}. The next hammer fall is "${next.title}"${next.targetDate ? `, due ${next.targetDate}` : ''}. Land that first — then ${open[0] ? `"${open[0].title}"` : 'the bench is clear'}. The reservoir is dark tonight, so the smith reads the ledger instead of the flame.`;
	}
	return `${g.title} sits at ${g.progress}° with no milestones struck ahead. Set the next hammer fall and the pace becomes readable. (The reservoir is dark — this counsel comes from the ledger, not the model.)`;
}

/** Assay verdict — model narrative when available, computed verdict otherwise. */
export async function assayVerdict(): Promise<{ lead: string; glow: string; tail: string; body: string }> {
	const v = verdict();
	const preds = predictions();
	if (preds.length === 0) return v;
	try {
		const brief = preds.map((p) => `- ${p.goal}: ${p.prediction} (${p.state}, ${p.confidence}%)`).join('\n');
		const text = await reservoirChat(
			[
				{ role: 'system', content: PERSONA },
				{
					role: 'user',
					content: `Read these pace calls and write a two-sentence assay body (plain text, no headline):\n${brief}\nStreak: ${streakDays()} days.`
				}
			],
			{ maxTokens: 160, temperature: 0.5 }
		);
		if (text && text.length > 20) return { ...v, body: text };
	} catch {
		// dark reservoir → computed verdict stands
	}
	return v;
}
