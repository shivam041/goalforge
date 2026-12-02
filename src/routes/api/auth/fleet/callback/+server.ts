import { json, redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {
	APP_ID,
	appKey,
	fleetCookie,
	hubUrl,
	readState
} from '#lib/server/fleet.ts';

export const GET: RequestHandler = async ({ request, url, cookies }) => {
	const code = url.searchParams.get('code') || '';
	const state = url.searchParams.get('state') || '';
	if (!code) return json({ error: 'missing code' }, { status: 400 });

	const key = appKey();
	if (!key) return json({ error: 'fleet key not configured' }, { status: 503 });

	const res = await fetch(`${hubUrl()}/api/auth/token`, {
		method: 'POST',
		headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
		body: JSON.stringify({ client: APP_ID, code })
	});
	if (!res.ok) return json({ error: 'code exchange failed' }, { status: 401 });

	const data = (await res.json()) as { token?: string };
	if (!data.token) return json({ error: 'no token in exchange' }, { status: 502 });

	const c = fleetCookie(request, data.token);
	cookies.set(c.name, c.value, c.options);
	throw redirect(303, readState(state));
};
