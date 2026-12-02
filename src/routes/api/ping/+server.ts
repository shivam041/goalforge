import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

import { serviceAuthed } from '#lib/server/fleet.ts';

/** auth.probe target — refuses anonymous, answers keyed service calls. */
export const GET: RequestHandler = async ({ request }) => {
	if (!serviceAuthed(request)) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}
	return json({ ok: true });
};
