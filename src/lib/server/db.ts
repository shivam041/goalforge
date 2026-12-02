/**
 * GoalForge store — better-sqlite3, same convention as keel/anvil/reela.
 * DB lives at $GOALFORGE_DATA_DIR/goalforge.db (default ./data/goalforge.db;
 * the container mounts ./data as its only volume).
 *
 * `activity` is the append-only ledger every mutation stamps — it powers the
 * heat log page, streaks, and "days alight". Nothing is ever derived back
 * out of UI state; the DB is the single source of truth.
 */
import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const DATA_DIR =
	(process.env.GOALFORGE_DATA_DIR && path.resolve(process.env.GOALFORGE_DATA_DIR)) ||
	path.join(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const globalForDb = globalThis as unknown as { __goalforgeDb?: Database.Database };

function open(): Database.Database {
	const db = new Database(path.join(DATA_DIR, 'goalforge.db'));
	db.pragma('journal_mode = WAL');
	db.pragma('foreign_keys = ON');
	db.exec(`
		CREATE TABLE IF NOT EXISTS goals (
			id TEXT PRIMARY KEY,
			title TEXT NOT NULL,
			description TEXT NOT NULL DEFAULT '',
			category TEXT NOT NULL DEFAULT 'personal',
			status TEXT NOT NULL DEFAULT 'active',
			progress REAL NOT NULL DEFAULT 0,
			current REAL NOT NULL DEFAULT 0,
			target REAL,
			unit TEXT NOT NULL DEFAULT '',
			due_date TEXT,
			start_date TEXT NOT NULL,
			created_at TEXT NOT NULL,
			updated_at TEXT NOT NULL,
			completed_at TEXT
		);
		CREATE TABLE IF NOT EXISTS milestones (
			id TEXT PRIMARY KEY,
			goal_id TEXT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
			title TEXT NOT NULL,
			completed INTEGER NOT NULL DEFAULT 0,
			target_date TEXT,
			completed_at TEXT,
			sort INTEGER NOT NULL DEFAULT 0
		);
		CREATE TABLE IF NOT EXISTS actions (
			id TEXT PRIMARY KEY,
			goal_id TEXT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
			title TEXT NOT NULL,
			completed INTEGER NOT NULL DEFAULT 0,
			due_date TEXT,
			created_at TEXT NOT NULL
		);
		CREATE TABLE IF NOT EXISTS strikes (
			id TEXT PRIMARY KEY,
			goal_id TEXT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
			value REAL NOT NULL,
			note TEXT NOT NULL DEFAULT '',
			created_at TEXT NOT NULL
		);
		CREATE TABLE IF NOT EXISTS counsel (
			id TEXT PRIMARY KEY,
			goal_id TEXT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
			role TEXT NOT NULL,
			message TEXT NOT NULL,
			created_at TEXT NOT NULL
		);
		CREATE TABLE IF NOT EXISTS activity (
			id TEXT PRIMARY KEY,
			goal_id TEXT REFERENCES goals(id) ON DELETE CASCADE,
			type TEXT NOT NULL,
			title TEXT NOT NULL,
			detail TEXT NOT NULL DEFAULT '',
			created_at TEXT NOT NULL
		);
		CREATE TABLE IF NOT EXISTS meta (
			key TEXT PRIMARY KEY,
			value TEXT NOT NULL DEFAULT ''
		);
		CREATE INDEX IF NOT EXISTS idx_milestones_goal ON milestones(goal_id);
		CREATE INDEX IF NOT EXISTS idx_actions_goal ON actions(goal_id);
		CREATE INDEX IF NOT EXISTS idx_strikes_goal ON strikes(goal_id, created_at);
		CREATE INDEX IF NOT EXISTS idx_counsel_goal ON counsel(goal_id, created_at);
		CREATE INDEX IF NOT EXISTS idx_activity_date ON activity(created_at);
	`);
	return db;
}

export function db(): Database.Database {
	if (!globalForDb.__goalforgeDb) {
		globalForDb.__goalforgeDb = open();
		seed(globalForDb.__goalforgeDb);
	}
	return globalForDb.__goalforgeDb;
}

export const uid = () => randomUUID();
export const nowIso = () => new Date().toISOString();
const day = (iso: string) => iso.slice(0, 10);

export function stamp(
	type: string,
	title: string,
	detail = '',
	goalId: string | null = null,
	at: string = nowIso()
) {
	db()
		.prepare('INSERT INTO activity (id, goal_id, type, title, detail, created_at) VALUES (?,?,?,?,?,?)')
		.run(uid(), goalId, type, title, detail, at);
}

/**
 * First-boot seed so the floor isn't empty in dev/demo. Mirrors the corpus
 * the UI shipped with — Shivam can melt every row from the UI itself.
 */
function seed(d: Database.Database) {
	const row = d.prepare("SELECT value FROM meta WHERE key = 'seeded'").get() as
		| { value: string }
		| undefined;
	if (row) return;

	const insGoal = d.prepare(`INSERT INTO goals
		(id,title,description,category,status,progress,current,target,unit,due_date,start_date,created_at,updated_at,completed_at)
		VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
	const insMs = d.prepare(
		'INSERT INTO milestones (id,goal_id,title,completed,target_date,completed_at,sort) VALUES (?,?,?,?,?,?,?)'
	);
	const insAct = d.prepare(
		'INSERT INTO actions (id,goal_id,title,completed,due_date,created_at) VALUES (?,?,?,?,?,?)'
	);
	const insStrike = d.prepare(
		'INSERT INTO strikes (id,goal_id,value,note,created_at) VALUES (?,?,?,?,?)'
	);

	const t = (iso: string) => `${iso}T12:00:00.000Z`;

	d.transaction(() => {
		// Goal 1 — Emergency Fund
		const g1 = uid();
		insGoal.run(
			g1, 'Save $10,000 Emergency Fund',
			'Build financial security with a fully-funded emergency fund',
			'finance', 'active', 75, 7500, 10000, '$',
			'2027-03-01', '2026-06-01', t('2026-06-01'), t('2026-11-30'), null
		);
		[['Save $2,500', 1, '2026-08-01', t('2026-08-01')],
		 ['Save $5,000', 1, '2026-10-01', t('2026-10-01')],
		 ['Save $7,500', 1, '2026-11-30', t('2026-11-30')],
		 ['Save $10,000', 0, '2027-03-01', null]
		].forEach((m, i) => insMs.run(uid(), g1, m[0], m[1], m[2], m[3], i));
		[['Set up automatic transfer of $400/month', 1, '2026-06-15'],
		 ['Open high-yield savings account', 1, '2026-06-20'],
		 ['Review and reduce monthly subscriptions', 1, '2026-07-01'],
		 ['Increase savings to $450/month', 0, '2026-12-15'],
		 ['Review progress and adjust if needed', 0, '2027-01-01']
		].forEach((a) => insAct.run(uid(), g1, a[0], a[1], a[2], t('2026-06-01')));
		[[800, '2026-06-15'], [1600, '2026-07-15'], [2500, '2026-08-01'], [3300, '2026-09-15'],
		 [5000, '2026-10-01'], [6200, '2026-11-10'], [7500, '2026-11-30']
		].forEach((s) => insStrike.run(uid(), g1, s[0], '', t(s[1] as string)));
		stamp('goal-created', 'Emergency fund entered the fire', 'Started the journey to financial security', g1, t('2026-06-01'));
		stamp('milestone', 'First savings strike', 'Saved the first $2,500', g1, t('2026-08-01'));
		stamp('progress', 'Savings strike', 'Reached 75% of the emergency fund', g1, t('2026-11-30'));

		// Goal 2 — Marathon
		const g2 = uid();
		insGoal.run(
			g2, 'Run Marathon', 'Complete first full marathon in under 4 hours',
			'health', 'active', 45, 45, 100, '%',
			'2027-05-15', '2026-08-15', t('2026-08-15'), t('2026-11-29'), null
		);
		[['Run a 10K comfortably', 1, '2026-09-20', t('2026-09-20')],
		 ['Half marathon distance', 1, '2026-11-02', t('2026-11-02')],
		 ['20-mile long run', 0, '2026-12-05', null],
		 ['Race day — sub 4 hours', 0, '2027-05-15', null]
		].forEach((m, i) => insMs.run(uid(), g2, m[0], m[1], m[2], m[3], i));
		[['Buy proper running shoes', 1, '2026-08-20'],
		 ['Follow the weekly plan — 4 runs', 0, '2026-12-07']
		].forEach((a) => insAct.run(uid(), g2, a[0], a[1], a[2], t('2026-08-15')));
		[[10, '2026-08-30'], [20, '2026-09-30'], [32, '2026-10-31'], [45, '2026-11-29']
		].forEach((s) => insStrike.run(uid(), g2, s[0], '', t(s[1] as string)));
		stamp('goal-created', 'Marathon heat ignited', 'Sub-4-hour target set', g2, t('2026-08-15'));
		stamp('milestone', '20-mile long run', 'Longest training run before the marathon', g2, t('2026-12-05'));

		// Goal 3 — Spanish (going cold)
		const g3 = uid();
		insGoal.run(
			g3, 'Learn Spanish', 'Achieve conversational fluency in Spanish',
			'learning', 'active', 30, 30, 100, '%',
			'2027-06-30', '2026-07-01', t('2026-07-01'), t('2026-11-25'), null
		);
		[['Finish unit 5', 0, '2026-12-15', null],
		 ['Hold a 10-minute conversation', 0, '2027-03-01', null]
		].forEach((m, i) => insMs.run(uid(), g3, m[0], m[1], m[2], m[3], i));
		[['Daily 15-minute practice block', 0, '2026-12-06']
		].forEach((a) => insAct.run(uid(), g3, a[0], a[1], a[2], t('2026-07-01')));
		[[12, '2026-07-20'], [22, '2026-09-01'], [30, '2026-11-25']
		].forEach((s) => insStrike.run(uid(), g3, s[0], '', t(s[1] as string)));
		stamp('goal-created', 'Spanish entered the fire', 'Conversational fluency target', g3, t('2026-07-01'));

		// Goal 4 — Side Project
		const g4 = uid();
		insGoal.run(
			g4, 'Launch Side Project', 'Build and ship a SaaS product',
			'career', 'active', 60, 60, 100, '%',
			'2027-04-01', '2026-05-01', t('2026-05-01'), t('2026-11-28'), null
		);
		[['Beta launch', 1, '2026-09-15', t('2026-09-15')],
		 ['First paying user', 0, '2027-02-01', null]
		].forEach((m, i) => insMs.run(uid(), g4, m[0], m[1], m[2], m[3], i));
		[[20, '2026-06-01'], [40, '2026-08-01'], [60, '2026-09-15']
		].forEach((s) => insStrike.run(uid(), g4, s[0], '', t(s[1] as string)));
		stamp('goal-created', 'Side project ignited', 'SaaS workpiece on the bench', g4, t('2026-05-01'));
		stamp('milestone', 'Side project launch', 'Beta launch of the SaaS workpiece', g4, t('2026-09-15'));

		// Goal 5 — Read 24 Books (paused)
		const g5 = uid();
		insGoal.run(
			g5, 'Read 24 Books', 'Read 2 books per month throughout the year',
			'learning', 'paused', 20, 5, 24, 'books',
			'2027-12-31', '2026-01-01', t('2026-01-01'), t('2026-11-20'), null
		);
		[[5, '2026-05-01']].forEach((s) => insStrike.run(uid(), g5, s[0], '', t(s[1] as string)));
		stamp('goal-created', 'Reading stack racked', '2 books a month', g5, t('2026-01-01'));

		// Goal 6 — Get Fit (quenched)
		const g6 = uid();
		insGoal.run(
			g6, 'Get Fit', 'Reach target weight and body composition',
			'health', 'completed', 100, 100, 100, '%',
			'2026-10-01', '2026-01-15', t('2026-01-15'), t('2026-10-01'), t('2026-10-01')
		);
		stamp('goal-created', 'Get Fit ignited', 'Target weight and composition', g6, t('2026-01-15'));
		stamp('completion', 'Get Fit — quenched', 'Reached target weight and body composition', g6, t('2026-10-01'));

		d.prepare("INSERT INTO meta (key, value) VALUES ('seeded', '1')").run();
	})();
}
