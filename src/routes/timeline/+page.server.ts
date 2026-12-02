import { timeline } from '#lib/server/derive.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { events: timeline() };
};
