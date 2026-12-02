/**
 * Shared shapes — what the server hands to pages. All dates are ISO strings
 * so SvelteKit load() data devalues cleanly.
 */

export type GoalStatus = 'active' | 'paused' | 'completed' | 'at-risk';

export const CATEGORIES = [
	'health',
	'finance',
	'career',
	'learning',
	'creativity',
	'relationships',
	'personal'
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface GoalSummary {
	id: string;
	title: string;
	description: string;
	category: string;
	status: GoalStatus;
	progress: number;
	current: number;
	target: number | null;
	unit: string;
	dueDate: string | null;
	startDate: string;
	lastUpdate: string;
}

export interface Milestone {
	id: string;
	title: string;
	completed: boolean;
	targetDate: string | null;
	completedAt: string | null;
	origin?: string;
}

export interface ActionItem {
	id: string;
	title: string;
	completed: boolean;
	dueDate: string | null;
	origin?: string;
}

export interface HistoryPoint {
	label: string;
	value: number;
}

export interface CounselMsg {
	id: string;
	role: 'user' | 'assistant';
	message: string;
	createdAt: string;
}

export interface GoalDetail extends GoalSummary {
	milestones: Milestone[];
	actions: ActionItem[];
	history: HistoryPoint[];
	counsel: CounselMsg[];
}

export type ActivityType = 'goal-created' | 'milestone' | 'progress' | 'completion';

export interface TimelineEvent {
	id: string;
	date: string;
	type: ActivityType;
	title: string;
	description: string;
	goalId?: string;
	goalTitle?: string;
	category?: string;
}

export interface FloorNote {
	kind: string;
	tone: 'torch' | 'straw' | 'heat';
	text: string;
}

export interface FloorStats {
	active: number;
	completed: number;
	avgTemp: number;
	strikesWeek: number;
	lastQuench: string | null;
}

export interface BalanceBand {
	area: string;
	score: number;
	goals: number;
}

export interface Prediction {
	goalId: string;
	goal: string;
	prediction: string;
	confidence: number;
	state: 'ahead' | 'steady' | 'cooling';
}
