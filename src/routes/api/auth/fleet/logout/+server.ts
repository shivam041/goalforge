import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { FLEET_SESSION_COOKIE, requestOrigin, ssoUrl } from '#lib/server/fleet.ts';

export const GET: RequestHandler = async ({ request, cookies }) => {
	cookies.delete(FLEET_SESSION_COOKIE, { path: '/' });
	const sso = `${ssoUrl(request)}/api/auth/logout?next=${encodeURIComponent(`${requestOrigin(request)}/`)}`;
	return new Response(null, { status: 303, headers: { location: sso } });
};

export const POST: RequestHandler = async ({ request, cookies }) => {
	cookies.delete(FLEET_SESSION_COOKIE, { path: '/' });
	const sso = `${ssoUrl(request)}/api/auth/logout?next=${encodeURIComponent(`${requestOrigin(request)}/`)}`;
	return json({ ok: true, hubLogout: sso });
};
