import { floorNotes, floorStats, lifeBalance } from '#lib/server/derive.ts';
import { listGoals } from '#lib/server/goals.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const goals = listGoals();
	const live = goals.filter((g) => g.status === 'active' || g.status === 'at-risk');
	return {
		stats: floorStats(),
		activeGoals: live.slice(0, 3),
		notes: floorNotes(),
		balance: lifeBalance()
	};
};
