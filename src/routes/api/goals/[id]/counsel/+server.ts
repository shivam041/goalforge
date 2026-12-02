import { json } from '@sveltejs/kit';
import { counsel } from '#lib/server/counsel.ts';
import { getGoal } from '#lib/server/goals.ts';
import type { RequestHandler } from './$types';

/** POST { message } → the smith's reply. Both sides persist to counsel. */
export const POST: RequestHandler = async ({ params, request }) => {
	if (!getGoal(params.id)) return json({ error: 'no_goal' }, { status: 404 });
	let message = '';
	try {
		const body = (await request.json()) as { message?: unknown };
		message = typeof body.message === 'string' ? body.message.trim() : '';
	} catch {
		return json({ error: 'bad_json' }, { status: 400 });
	}
	if (!message || message.length > 2000) return json({ error: 'bad_message' }, { status: 400 });
	const reply = await counsel(params.id, message);
	return json({ reply });
};
