import { assayVerdict } from '#lib/server/counsel.ts';
import {
	categoryPerformance,
	findings,
	predictions,
	trends,
	weeklyPour
} from '#lib/server/derive.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {
		verdict: await assayVerdict(),
		trends: trends(),
		findings: findings(),
		categories: categoryPerformance(),
		predictions: predictions(),
		pour: weeklyPour()
	};
};
