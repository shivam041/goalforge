import type { RequestHandler } from './$types';
import { APP_ID, localPath, requestOrigin, signState, ssoUrl } from '#lib/server/fleet.ts';

export const GET: RequestHandler = async ({ request, url }) => {
	const next = localPath(url.searchParams.get('next'));
	const ret = `${requestOrigin(request)}/api/auth/fleet/callback`;
	const target = new URL(`${ssoUrl(request)}/api/auth/authorize`);
	target.searchParams.set('client', APP_ID);
	target.searchParams.set('return', ret);
	target.searchParams.set('state', signState(next));
	return new Response(null, { status: 303, headers: { location: target.toString() } });
};
