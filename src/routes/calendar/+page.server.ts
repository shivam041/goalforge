import { calendarItems, yearCounts, listGoals } from '#lib/server/goals.ts';
import { forgeMonthPlan } from '#lib/server/plan.ts';
import type { Actions, PageServerLoad } from './$types';

const DAY = 86400000;
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export const load: PageServerLoad = async ({ url }) => {
	const m = /^\d{4}-\d{2}$/.test(url.searchParams.get('m') || '')
		? url.searchParams.get('m')!
		: iso(Date.now()).slice(0, 7);
	const [y, mo] = m.split('-').map(Number);
	// Pad the window to cover the visible grid (up to 42 cells from Monday).
	const first = new Date(Date.UTC(y, mo - 1, 1));
	const lead = (first.getUTCDay() + 6) % 7; // Monday-first offset
	const days = new Date(Date.UTC(y, mo, 0)).getUTCDate();
	const from = iso(first.getTime() - lead * DAY);
	const to = iso(first.getTime() + (days - 1 + (42 - lead - days > 6 ? 13 : 6)) * DAY);

	return {
		month: m,
		items: calendarItems(from, to),
		years: yearCounts(y),
		goals: listGoals().filter((g) => g.status !== 'completed')
	};
};

export const actions: Actions = {
	plan: async () => {
		const r = await forgeMonthPlan();
		return { planned: r };
	}
};
