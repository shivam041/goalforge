/**
 * Goal queries + mutations. Every write stamps the activity ledger — that's
 * what makes the heat log, streaks, and "days alight" real instead of
 * re-derived UI state.
 */
import { db, uid, nowIso, stamp } from './db.ts';
import type {
	ActionItem,
	CounselMsg,
	GoalDetail,
	GoalSummary,
	GoalStatus,
	HistoryPoint,
	Milestone,
	TimelineEvent
} from '#lib/forge/types.ts';

type Row = Record<string, unknown>;

const COLD_AFTER_DAYS = 5;

function lastActivity(goalId: string): string {
	const r = db()
		.prepare(
			`SELECT MAX(at) AS at FROM (
				SELECT created_at AS at FROM activity WHERE goal_id = ?
				UNION ALL SELECT created_at FROM strikes WHERE goal_id = ?
			)`
		)
		.get(goalId, goalId) as { at: string | null } | undefined;
	return r?.at || '';
}

function toSummary(r: Row): GoalSummary {
	const status = r.status as GoalStatus;
	const last = lastActivity(r.id as string) || (r.updated_at as string);
	const cold =
		status === 'active' &&
		last !== '' &&
		(Date.now() - new Date(last).getTime()) / 86400000 > COLD_AFTER_DAYS;
	return {
		id: r.id as string,
		title: r.title as string,
		description: r.description as string,
		category: r.category as string,
		status: cold ? 'at-risk' : status,
		progress: Math.round(r.progress as number),
		current: r.current as number,
		target: r.target as number | null,
		unit: r.unit as string,
		dueDate: (r.due_date as string) || null,
		startDate: r.start_date as string,
		lastUpdate: last
	};
}

export function listGoals(): GoalSummary[] {
	const rows = db()
		.prepare("SELECT * FROM goals ORDER BY status = 'completed', updated_at DESC")
		.all() as Row[];
	return rows.map(toSummary);
}

export function getGoal(id: string): GoalDetail | null {
	const r = db().prepare('SELECT * FROM goals WHERE id = ?').get(id) as Row | undefined;
	if (!r) return null;
	return { ...toSummary(r), milestones: listMilestones(id), actions: listActions(id), history: history(id), counsel: listCounsel(id) };
}

function listMilestones(goalId: string): Milestone[] {
	const rows = db()
		.prepare('SELECT * FROM milestones WHERE goal_id = ? ORDER BY sort, target_date')
		.all(goalId) as Row[];
	return rows.map((m) => ({
		id: m.id as string,
		title: m.title as string,
		completed: !!m.completed,
		targetDate: (m.target_date as string) || null,
		completedAt: (m.completed_at as string) || null
	}));
}

function listActions(goalId: string): ActionItem[] {
	const rows = db()
		.prepare('SELECT * FROM actions WHERE goal_id = ? ORDER BY due_date, created_at')
		.all(goalId) as Row[];
	return rows.map((a) => ({
		id: a.id as string,
		title: a.title as string,
		completed: !!a.completed,
		dueDate: (a.due_date as string) || null
	}));
}

function listCounsel(goalId: string): CounselMsg[] {
	const rows = db()
		.prepare('SELECT * FROM counsel WHERE goal_id = ? ORDER BY created_at LIMIT 50')
		.all(goalId) as Row[];
	return rows.map((c) => ({
		id: c.id as string,
		role: c.role as 'user' | 'assistant',
		message: c.message as string,
		createdAt: c.created_at as string
	}));
}

/** Monthly buckets of the goal's accumulated value — the heat-history bars. */
function history(goalId: string): HistoryPoint[] {
	const rows = db()
		.prepare('SELECT value, created_at FROM strikes WHERE goal_id = ? ORDER BY created_at')
		.all(goalId) as Row[];
	const byMonth = new Map<string, number>();
	for (const s of rows) {
		const d = new Date(s.created_at as string);
		byMonth.set(`${d.getUTCFullYear()}-${d.getUTCMonth()}`, s.value as number);
	}
	return [...byMonth.entries()].map(([key, value]) => {
		const [y, m] = key.split('-').map(Number);
		const label = new Date(Date.UTC(y, m)).toLocaleDateString('en-US', {
			month: 'short',
			timeZone: 'UTC'
		});
		return { label, value };
	});
}

// ---------- mutations ----------

export interface GoalInput {
	title: string;
	description: string;
	category: string;
	unit: string;
	target: number | null;
	dueDate: string | null;
	milestones?: string[];
}

export function createGoal(input: GoalInput): string {
	const id = uid();
	const now = nowIso();
	const today = now.slice(0, 10);
	db()
		.prepare(`INSERT INTO goals
			(id,title,description,category,status,progress,current,target,unit,due_date,start_date,created_at,updated_at)
			VALUES (?,?,?,?, 'active', 0, 0, ?,?,?,?,?,?)`)
		.run(id, input.title, input.description, input.category, input.target, input.unit, input.dueDate, today, now, now);
	const insMs = db().prepare(
		'INSERT INTO milestones (id,goal_id,title,completed,target_date,sort) VALUES (?,?,?,0,NULL,?)'
	);
	(input.milestones ?? []).forEach((m, i) => insMs.run(uid(), id, m, i));
	stamp('goal-created', `${input.title} entered the fire`, input.description, id);
	return id;
}

export function updateGoal(id: string, input: Omit<GoalInput, 'milestones'>): void {
	db()
		.prepare(
			'UPDATE goals SET title=?, description=?, category=?, unit=?, target=?, due_date=?, updated_at=? WHERE id=?'
		)
		.run(input.title, input.description, input.category, input.unit, input.target, input.dueDate, nowIso(), id);
}

export function setStatus(id: string, status: 'active' | 'paused'): void {
	db().prepare('UPDATE goals SET status=?, updated_at=? WHERE id=?').run(status, nowIso(), id);
	const g = db().prepare('SELECT title FROM goals WHERE id=?').get(id) as Row | undefined;
	if (g) stamp('progress', status === 'paused' ? `${g.title} pulled from the fire` : `${g.title} back in the fire`, '', id);
}

export function meltGoal(id: string): void {
	db().prepare('DELETE FROM goals WHERE id = ?').run(id);
}

/**
 * Log a strike: a new absolute reading of the workpiece's accumulated value
 * (or its temperature % when the goal has no numeric target). Idempotent:
 * an identical reading within 5 minutes merges into the previous stamp.
 */
export function logStrike(id: string, value: number, note = ''): void {
	const g = db().prepare('SELECT * FROM goals WHERE id = ?').get(id) as Row | undefined;
	if (!g) return;

	const last = db()
		.prepare('SELECT value, created_at FROM strikes WHERE goal_id = ? ORDER BY created_at DESC LIMIT 1')
		.get(id) as Row | undefined;
	if (last && last.value === value && Date.now() - new Date(last.created_at as string).getTime() < 5 * 60_000) {
		return;
	}

	const target = g.target as number | null;
	const current = target ? Math.min(value, target) : value;
	const progress = target
		? Math.min(100, Math.round((current / target) * 100))
		: Math.max(0, Math.min(100, Math.round(value)));
	const now = nowIso();
	const quenched = progress >= 100;
	const status = quenched ? 'completed' : (g.status as string) === 'completed' ? 'active' : (g.status as string);

	db()
		.prepare(
			'UPDATE goals SET current=?, progress=?, status=?, updated_at=?, completed_at=? WHERE id=?'
		)
		.run(current, progress, status, now, quenched ? now : null, id);
	db()
		.prepare('INSERT INTO strikes (id,goal_id,value,note,created_at) VALUES (?,?,?,?,?)')
		.run(uid(), id, value, note, now);

	if (quenched && (g.status as string) !== 'completed') {
		stamp('completion', `${g.title} — quenched`, `Reached ${progress}% of the workpiece`, id);
	} else {
		stamp('progress', `${g.title} — heat rose`, note || `Now reads ${progress}%`, id);
	}
}

export function toggleMilestone(id: string): void {
	const m = db().prepare('SELECT * FROM milestones WHERE id = ?').get(id) as Row | undefined;
	if (!m) return;
	const done = !m.completed;
	const now = nowIso();
	db().prepare('UPDATE milestones SET completed=?, completed_at=? WHERE id=?').run(done ? 1 : 0, done ? now : null, id);
	db().prepare('UPDATE goals SET updated_at=? WHERE id=?').run(now, m.goal_id);
	const g = db().prepare('SELECT title FROM goals WHERE id=?').get(m.goal_id) as Row;
	if (done) stamp('milestone', m.title as string, `Struck on ${(g.title as string)}`, m.goal_id as string);
}

export function addMilestone(goalId: string, title: string, targetDate: string | null): void {
	const { n } = db().prepare('SELECT COUNT(*) AS n FROM milestones WHERE goal_id=?').get(goalId) as { n: number };
	db()
		.prepare('INSERT INTO milestones (id,goal_id,title,completed,target_date,sort) VALUES (?,?,?,0,?,?)')
		.run(uid(), goalId, title, targetDate, n);
	db().prepare('UPDATE goals SET updated_at=? WHERE id=?').run(nowIso(), goalId);
}

export function toggleAction(id: string): void {
	db().prepare('UPDATE actions SET completed = NOT completed WHERE id = ?').run(id);
	const a = db().prepare('SELECT goal_id FROM actions WHERE id=?').get(id) as Row | undefined;
	if (a) db().prepare('UPDATE goals SET updated_at=? WHERE id=?').run(nowIso(), a.goal_id);
}

export function addAction(goalId: string, title: string, dueDate: string | null): void {
	db()
		.prepare('INSERT INTO actions (id,goal_id,title,completed,due_date,created_at) VALUES (?,?,?,0,?,?)')
		.run(uid(), goalId, title, dueDate, nowIso());
	db().prepare('UPDATE goals SET updated_at=? WHERE id=?').run(nowIso(), goalId);
}

export function addCounsel(goalId: string, role: 'user' | 'assistant', message: string): void {
	db()
		.prepare('INSERT INTO counsel (id,goal_id,role,message,created_at) VALUES (?,?,?,?,?)')
		.run(uid(), goalId, role, message, nowIso());
}

// ---------- timeline ----------

export function timeline(): TimelineEvent[] {
	const past = db()
		.prepare(`SELECT a.*, g.title AS goal_title, g.category AS goal_category
			FROM activity a LEFT JOIN goals g ON g.id = a.goal_id ORDER BY a.created_at DESC LIMIT 300`)
		.all() as Row[];
	const pastEvents: TimelineEvent[] = past.map((r) => ({
		id: r.id as string,
		date: r.created_at as string,
		type: r.type as TimelineEvent['type'],
		title: r.title as string,
		description: r.detail as string,
		goalId: (r.goal_id as string) || undefined,
		goalTitle: (r.goal_title as string) || undefined,
		category: (r.goal_category as string) || undefined
	}));

	const upcoming = db()
		.prepare(`SELECT m.*, g.title AS goal_title, g.category AS goal_category, g.status AS goal_status
			FROM milestones m JOIN goals g ON g.id = m.goal_id
			WHERE m.completed = 0 AND m.target_date IS NOT NULL AND g.status != 'completed'
			ORDER BY m.target_date LIMIT 50`)
		.all() as Row[];
	const futureEvents: TimelineEvent[] = upcoming.map((m) => ({
		id: `ms-${m.id}`,
		date: `${m.target_date}T12:00:00.000Z`,
		type: 'milestone',
		title: m.title as string,
		description: `Hammer due on ${(m.goal_title as string) || 'the workpiece'}`,
		goalId: m.goal_id as string,
		goalTitle: (m.goal_title as string) || undefined,
		category: (m.goal_category as string) || undefined
	}));

	return [...pastEvents, ...futureEvents];
}

export function activityDates(): string[] {
	const rows = db().prepare('SELECT DISTINCT substr(created_at, 1, 10) AS d FROM activity').all() as Row[];
	return rows.map((r) => r.d as string);
}
