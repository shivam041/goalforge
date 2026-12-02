import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { FLEET_SESSION_COOKIE, serviceAuthed } from '#lib/server/fleet.ts';

/**
 * Fleet session gate — SvelteKit port of @fleet/auth middleware.
 * Presence check only: humans need a fleet_session cookie (or get bounced to
 * Hub SSO), /api/* calls accept the app's Bearer key.
 */

const PUBLIC_PREFIXES = [
	'/login',
	'/api/health',
	'/api/auth/',
	'/manifest.webmanifest',
	'/sw.js',
	'/icons/',
	'/favicon.ico',
	'/apple-touch-icon',
	'/_app/'
];

function isPublic(pathname: string): boolean {
	return PUBLIC_PREFIXES.some(
		(p) => pathname === p || pathname.startsWith(p.endsWith('/') ? p : `${p}/`)
	);
}

export const handle: Handle = async ({ event, resolve }) => {
	const { pathname } = event.url;

	if (isPublic(pathname)) return resolve(event);

	if (pathname.startsWith('/api/') && serviceAuthed(event.request)) {
		return resolve(event);
	}

	if (!event.cookies.get(FLEET_SESSION_COOKIE)) {
		if (pathname.startsWith('/api/')) {
			return new Response(JSON.stringify({ error: 'Unauthorized' }), {
				status: 401,
				headers: { 'content-type': 'application/json' }
			});
		}
		const next = `${pathname}${event.url.search}`;
		throw redirect(303, `/api/auth/fleet/login?next=${encodeURIComponent(next)}`);
	}

	return resolve(event);
};
