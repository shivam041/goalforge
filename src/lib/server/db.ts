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
	// Additive columns — origin marks whether a row was laid down by hand or
	// planned by the smith.
	for (const table of ['actions', 'milestones']) {
		const cols = db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
		if (!cols.some((c) => c.name === 'origin')) {
			db.exec(`ALTER TABLE ${table} ADD COLUMN origin TEXT NOT NULL DEFAULT 'manual'`);
		}
	}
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
		// Shivam's 2027 corpus — goals stay generic enough to demo, but these
		// are the real four. Strikes carry a single "opening reading"; nothing
		// fabricated beyond it.
		const now = nowIso();

		const g1 = uid();
		insGoal.run(
			g1, 'Save $15,000', 'Build the full savings stack by year end',
			'finance', 'active', 0, 0, 15000, '$',
			'2027-12-31', '2027-01-01', now, now, null
		);
		[['Save $5,000', '2027-04-01'], ['Save $10,000', '2027-08-01'], ['Save $15,000', '2027-12-31']]
			.forEach((m, i) => insMs.run(uid(), g1, m[0], 0, m[1], null, i));
		[['Open or move to a high-yield savings account', '2026-12-10'],
		 ['Set up automatic monthly transfer', '2026-12-15'],
		 ['Audit subscriptions and cut recurring spend', '2026-12-20']]
			.forEach((a) => insAct.run(uid(), g1, a[0], 0, a[1], now));
		insStrike.run(uid(), g1, 0, 'opening reading', now);
		stamp('goal-created', 'The $15,000 stack entered the fire', 'Full savings target marked', g1, now);

		const g2 = uid();
		insGoal.run(
			g2, 'Run a half marathon', 'Build up to 21.1km and race it',
			'health', 'active', 0, 0, 100, '%',
			'2027-10-15', '2027-01-01', now, now, null
		);
		[['Run 5K comfortably', '2027-02-01'], ['Run 10K', '2027-04-15'], ['15K long run', '2027-07-01'], ['Race day — 21.1km', '2027-10-15']]
			.forEach((m, i) => insMs.run(uid(), g2, m[0], 0, m[1], null, i));
		[['Get fitted for running shoes', '2026-12-15'], ['Run 3 times this week — easy pace', '2026-12-08']]
			.forEach((a) => insAct.run(uid(), g2, a[0], 0, a[1], now));
		insStrike.run(uid(), g2, 0, 'opening reading', now);
		stamp('goal-created', 'Half marathon heat ignited', 'Race window: fall 2027', g2, now);

		const g3 = uid();
		insGoal.run(
			g3, 'Ship a project and master a skill every month',
			'Twelve builds, twelve skills — one of each per month through 2027',
			'career', 'active', 0, 0, 12, 'months',
			'2027-12-31', '2027-01-01', now, now, null
		);
		const monthPicks = [
			'Local-first markdown journal search engine with fuzzy matching: learn speed reading',
			'ESP32 ambient room temperature and humidity logger ($10 sensor): learn meditation and breathwork',
			'Browser-based interactive solar system gravity simulator: learn sketching and visual note-taking',
			'CLI Pomodoro timer with desktop notifications and sound: learn proper running form',
			'SVG custom QR code art generator with gradient fills: learn knife skills and a signature dish',
			'Raspberry Pi Pico retro digital stopwatch ($9 board): learn conversational phrases in a new language',
			'Browser-based HTML5 canvas particle fountain toy: learn photography composition',
			'Local SQLite personal expense tracker web app: learn personal-finance and investing literacy',
			'Open-source CLI password generator and strength evaluator: learn touch typing at 90wpm',
			'Hacktoberfest local issue tracker dashboard with filters: learn public speaking',
			'Zero-dependency HTML5 periodic table explorer: learn basic first aid and CPR',
			'Advent of Code interactive snowflake fractal visualizer: learn reading sheet music'
		];
		monthPicks.forEach((pick, i) => {
			insMs.run(uid(), g3, `Month ${i + 1} — ${pick}`, 0, `2027-${String(i + 1).padStart(2, '0')}-28`, null, i);
		});
		[['Choose the month-1 skill', '2026-12-05'], ['Scope the month-1 project', '2026-12-08']]
			.forEach((a) => insAct.run(uid(), g3, a[0], 0, a[1], now));
		insStrike.run(uid(), g3, 0, 'opening reading', now);
		stamp('goal-created', 'The monthly forge cadence is set', '12 builds, 12 skills', g3, now);

		const g4 = uid();
		insGoal.run(
			g4, 'Grow Instagram — photography & video',
			'Become a good photographer and videographer; grow the account through consistent posting',
			'creativity', 'active', 0, 0, 1000, 'followers',
			'2027-12-31', '2027-01-01', now, now, null
		);
		[['First 100 followers', '2027-03-01'], ['500 followers', '2027-07-01'], ['1,000 followers', '2027-12-31']]
			.forEach((m, i) => insMs.run(uid(), g4, m[0], 0, m[1], null, i));
		[['Define content pillars — photo vs video split', '2026-12-06'],
		 ['Audit 5 accounts worth emulating', '2026-12-10'],
		 ['Post 3 times this week — 2 reels, 1 carousel', '2026-12-08']]
			.forEach((a) => insAct.run(uid(), g4, a[0], 0, a[1], now));
		insStrike.run(uid(), g4, 0, 'opening reading', now);
		stamp('goal-created', 'Instagram workpiece on the bench', 'Follower count logged as strikes', g4, now);

		d.prepare("INSERT INTO meta (key, value) VALUES ('seeded', '1')").run();
	})();
}
