/**
 * Readouts — every number on the floor, rack, log, and assay computed from
 * the store. Nothing here is fabricated; empty states surface as zeros and
 * honest copy.
 */
import { db } from './db.ts';
import { activityDates, listGoals, timeline } from './goals.ts';
import {
	CATEGORIES,
	type BalanceBand,
	type FloorNote,
	type FloorStats,
	type GoalSummary,
	type Prediction
} from '#lib/forge/types.ts';

const DAY = 86400000;
const daysSince = (iso: string) => (Date.now() - new Date(iso).getTime()) / DAY;

export function floorStats(): FloorStats {
	const goals = listGoals();
	const active = goals.filter((g) => g.status !== 'completed' && g.status !== 'paused');
	const week = db()
		.prepare("SELECT COUNT(*) AS n FROM strikes WHERE created_at >= datetime('now', '-7 days')")
		.get() as { n: number };
	const lastQuench = db()
		.prepare("SELECT MAX(completed_at) AS at FROM goals WHERE status = 'completed'")
		.get() as { at: string | null };
	const live = goals.filter((g) => g.status === 'active' || g.status === 'at-risk');
	return {
		active: active.length,
		completed: goals.filter((g) => g.status === 'completed').length,
		avgTemp: live.length ? Math.round(live.reduce((s, g) => s + g.progress, 0) / live.length) : 0,
		strikesWeek: week.n,
		lastQuench: lastQuench.at ? lastQuench.at.slice(0, 10) : null
	};
}

export function crucibleHeat(): number {
	return floorStats().avgTemp;
}

export function lifeBalance(): BalanceBand[] {
	const goals = listGoals();
	return CATEGORIES.map((area) => {
		const inBand = goals.filter((g) => g.category === area);
		return {
			area,
			goals: inBand.length,
			score: inBand.length ? Math.round(inBand.reduce((s, g) => s + g.progress, 0) / inBand.length) : 0
		};
	});
}

export function categoryPerformance(): BalanceBand[] {
	return lifeBalance();
}

/** The smith's margin — three honest observations, coldest problem first. */
export function floorNotes(): FloorNote[] {
	const goals = listGoals();
	const notes: FloorNote[] = [];

	const coldest = goals
		.filter((g) => g.status === 'active' || g.status === 'at-risk')
		.sort((a, b) => daysSince(b.lastUpdate) - daysSince(a.lastUpdate))[0];
	if (coldest && daysSince(coldest.lastUpdate) >= 4) {
		notes.push({
			kind: 'going cold',
			tone: 'heat',
			text: `${coldest.title} hasn't been touched in ${Math.floor(daysSince(coldest.lastUpdate))} days. Reheat it or take it off the rack.`
		});
	}

	const empty = lifeBalance().filter((b) => b.goals === 0)[0];
	if (empty) {
		notes.push({
			kind: 'thin stock',
			tone: 'straw',
			text: `No ${empty.area} goal on the bench. The balance read says something in that band belongs in the fire.`
		});
	}

	const week = db()
		.prepare(
			"SELECT g.title, COUNT(*) AS n FROM strikes s JOIN goals g ON g.id = s.goal_id WHERE s.created_at >= datetime('now','-7 days') GROUP BY s.goal_id ORDER BY n DESC LIMIT 1"
		)
		.get() as { title: string; n: number } | undefined;
	if (week && week.n >= 2) {
		notes.push({ kind: 'struck well', tone: 'torch', text: `${week.title} took ${week.n} strikes this week — that workpiece is taking shape.` });
	} else {
		const streak = streakDays();
		if (streak >= 3) {
			notes.push({ kind: 'struck well', tone: 'torch', text: `The forge has been alight ${streak} days straight. Keep the rhythm.` });
		}
	}

	if (notes.length === 0) {
		notes.push({ kind: 'fresh iron', tone: 'torch', text: 'The forge is lit and the rack is yours. Forge a new heat to begin.' });
	}
	return notes.slice(0, 3);
}

/** Consecutive days with at least one stamp, ending today or yesterday. */
export function streakDays(): number {
	const dates = new Set(activityDates());
	if (!dates.size) return 0;
	const cursor = new Date();
	const key = (d: Date) => d.toISOString().slice(0, 10);
	if (!dates.has(key(cursor))) cursor.setDate(cursor.getDate() - 1);
	if (!dates.has(key(cursor))) return 0;
	let streak = 0;
	while (dates.has(key(cursor))) {
		streak++;
		cursor.setDate(cursor.getDate() - 1);
	}
	return streak;
}

export interface WeeklyPour {
	worked: number;
	totalLive: number;
	strikes: number;
	daysAlight: number;
}

export function weeklyPour(): WeeklyPour {
	const w = db()
		.prepare(
			"SELECT COUNT(*) AS strikes, COUNT(DISTINCT goal_id) AS worked, COUNT(DISTINCT substr(created_at,1,10)) AS days FROM activity WHERE created_at >= datetime('now','-7 days')"
		)
		.get() as { strikes: number; worked: number; days: number };
	const totalLive = listGoals().filter((g) => g.status === 'active' || g.status === 'at-risk').length;
	return { worked: w.worked, totalLive, strikes: w.strikes, daysAlight: Math.min(7, w.days) };
}

export interface Trend {
	metric: string;
	value: number;
	suffix: string;
	delta: number | null;
}

export function trends(): Trend[] {
	const stats = floorStats();
	const week = db()
		.prepare("SELECT COUNT(*) AS n FROM activity WHERE created_at >= datetime('now','-7 days')")
		.get() as { n: number };
	const prevWeek = db()
		.prepare("SELECT COUNT(*) AS n FROM activity WHERE created_at >= datetime('now','-14 days') AND created_at < datetime('now','-7 days')")
		.get() as { n: number };
	const month = db()
		.prepare("SELECT COUNT(*) AS n FROM goals WHERE completed_at >= datetime('now','-30 days')")
		.get() as { n: number };
	const prevMonth = db()
		.prepare("SELECT COUNT(*) AS n FROM goals WHERE completed_at >= datetime('now','-60 days') AND completed_at < datetime('now','-30 days')")
		.get() as { n: number };
	const total = listGoals().length;
	return [
		{ metric: 'quench rate', value: total ? Math.round((stats.completed / total) * 100) : 0, suffix: '%', delta: month.n - prevMonth.n },
		{ metric: 'avg temperature', value: stats.avgTemp, suffix: '°', delta: null },
		{ metric: 'heats in fire', value: stats.active, suffix: '', delta: null },
		{ metric: 'forge tempo', value: week.n, suffix: '', delta: week.n - prevWeek.n }
	];
}

export interface Finding {
	type: 'trend' | 'pattern' | 'recommendation' | 'achievement';
	title: string;
	description: string;
	impact: 'high' | 'medium' | 'low';
	category: string;
}

export function findings(): Finding[] {
	const out: Finding[] = [];
	const goals = listGoals();
	const streak = streakDays();

	if (streak >= 7) {
		out.push({ type: 'achievement', title: `${streak}-day streak`, description: `You've struck metal every day for ${streak} days.`, impact: 'high', category: 'habits' });
	}

	const coldest = goals
		.filter((g) => g.status === 'active' || g.status === 'at-risk')
		.sort((a, b) => daysSince(b.lastUpdate) - daysSince(a.lastUpdate))[0];
	if (coldest && daysSince(coldest.lastUpdate) >= 4) {
		out.push({
			type: 'trend', title: `${coldest.title} is losing heat`,
			description: `No activity in ${Math.floor(daysSince(coldest.lastUpdate))} days — workpieces that cool past a week rarely come back on their own.`,
			impact: 'high', category: coldest.category
		});
	}

	const empty = lifeBalance().filter((b) => b.goals === 0);
	if (empty.length) {
		out.push({
			type: 'recommendation', title: 'Stock the empty rack',
			description: `${empty[0].area} is the coldest band — nothing in the fire there at all.`,
			impact: 'medium', category: 'balance'
		});
	}

	const hottest = goals.filter((g) => g.status !== 'completed').sort((a, b) => b.progress - a.progress)[0];
	if (hottest && hottest.progress >= 70) {
		out.push({
			type: 'pattern', title: `${hottest.title} is near the quench`,
			description: `At ${hottest.progress}° it's the hottest bar on the rack — a finishing push this week would seal it.`,
			impact: 'low', category: hottest.category
		});
	}

	if (out.length === 0) {
		out.push({ type: 'trend', title: 'A cold forge', description: 'No strikes on record yet — the assay has nothing to read until the first blow lands.', impact: 'low', category: 'overall' });
	}
	return out.slice(0, 4);
}

/** Pace call per live goal — projected finish vs quench day. */
export function predictions(): Prediction[] {
	const goals = listGoals().filter((g) => g.status === 'active' || g.status === 'at-risk');
	return goals.slice(0, 4).map((g) => project(g));
}

function project(g: GoalSummary): Prediction {
	const due = g.dueDate ? new Date(g.dueDate).getTime() : null;
	// Pace is read from the strike ledger — two readings minimum before the
	// smith calls anything. Start-date math would be fabricated precision.
	const s = db()
		.prepare('SELECT value, created_at FROM strikes WHERE goal_id = ? ORDER BY created_at')
		.all(g.id) as { value: number; created_at: string }[];
	const scale = g.target && g.target > 0 ? g.target : 100;
	const rate =
		s.length >= 2
			? (((s[s.length - 1].value - s[0].value) / scale) * 100) /
				Math.max(1, (new Date(s[s.length - 1].created_at).getTime() - new Date(s[0].created_at).getTime()) / DAY)
			: 0;

	if (!due || s.length < 2 || rate <= 0) {
		return {
			goalId: g.id,
			goal: g.title,
			prediction: s.length < 2 ? 'No pace on record — log two strikes and the smith can read the metal' : 'No quench day set — pace unreadable',
			confidence: 55,
			state: 'steady'
		};
	}

	const projectedFinish = Date.now() + ((100 - g.progress) / rate) * DAY;
	const slipDays = Math.round((projectedFinish - due) / DAY);
	const confidence = Math.min(95, 50 + s.length * 6);

	if (slipDays < -7) {
		return { goalId: g.id, goal: g.title, prediction: `On track to quench ${Math.abs(slipDays)} days early`, confidence, state: 'ahead' };
	}
	if (slipDays > 14) {
		return { goalId: g.id, goal: g.title, prediction: `Cooling — projecting ${slipDays} days past quench day`, confidence, state: 'cooling' };
	}
	return { goalId: g.id, goal: g.title, prediction: 'On track for quench day', confidence, state: 'steady' };
}

/** One-line verdict for the assay masthead + its paragraph. */
export function verdict(): { lead: string; glow: string; tail: string; body: string } {
	const preds = predictions();
	const cooling = preds.filter((p) => p.state === 'cooling');
	const ahead = preds.filter((p) => p.state === 'ahead');
	const stats = floorStats();
	const streak = streakDays();

	if (cooling.length === 0 && ahead.length > 0) {
		return {
			lead: 'Running', glow: 'ahead,', tail: 'every bar holding heat.',
			body: `${stats.active} heats in the fire and the pace reads clean across the rack.${streak >= 3 ? ` The forge has been alight ${streak} days straight.` : ''}`
		};
	}
	if (cooling.length > 0) {
		const worst = cooling.sort((a, b) => a.confidence - b.confidence)[0];
		return {
			lead: ahead.length ? 'Running' : 'Holding', glow: ahead.length ? 'ahead,' : 'steady,',
			tail: cooling.length === 1 ? 'one bar going cold.' : `${cooling.length} bars going cold.`,
			body: `${worst.goal} is the workpiece losing temperature — ${worst.prediction.toLowerCase()}. Give it a morning slot or let it cool on the rack.`
		};
	}
	return {
		lead: 'The forge is', glow: 'lit,', tail: 'the rack is fresh.',
		body: 'No pace to read yet — log strikes and the smith will start calling it.'
	};
}

export { timeline };
