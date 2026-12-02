import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { APP_ID } from '#lib/server/fleet.ts';

const started = Date.now();

/** Fleet contract health payload (schema from @fleet/health). */
export const GET: RequestHandler = async () => {
	const status = 'ok';
	return json({
		status,
		service: APP_ID,
		version: process.env.FLEET_VERSION || process.env.npm_package_version || '0.0.1',
		uptimeSec: Math.round((Date.now() - started) / 1000),
		memMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
		checks: {
			self: { ok: true }
		},
		ok: true,
		ts: new Date().toISOString()
	});
};
