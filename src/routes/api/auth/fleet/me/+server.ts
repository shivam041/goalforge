import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { FLEET_SESSION_COOKIE } from '#lib/server/fleet.ts';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!cookies.get(FLEET_SESSION_COOKIE)) {
		return json({ authenticated: false }, { status: 401 });
	}
	return json({ authenticated: true });
};
