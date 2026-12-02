import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * Fleet SSO + service-key helpers — SvelteKit port of @fleet/auth.
 * Flow: /api/auth/fleet/login → Hub /api/auth/authorize →
 * /api/auth/fleet/callback?code → POST Hub /api/auth/token (app Bearer key) →
 * fleet_session cookie.
 */

export const APP_ID = 'goalforge';
export const FLEET_SESSION_COOKIE = 'fleet_session';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export function hubUrl(): string {
	return (process.env.HUB_URL || process.env.SWITCHYARD_URL || 'http://127.0.0.1:5050').replace(/\/$/, '');
}

export function appKey(): string {
	const env = process.env[`FLEET_KEY_${APP_ID.toUpperCase()}`];
	if (env?.trim()) return env.trim();
	try {
		return fs.readFileSync(path.join(os.homedir(), '.config', 'fleet', 'keys', APP_ID), 'utf8').trim();
	} catch {
		return '';
	}
}

export function requestOrigin(req: Request): string {
	const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || 'localhost';
	const proto = (req.headers.get('x-forwarded-proto') || 'https').split(',')[0].trim();
	return `${proto}://${host}`;
}

/** Where the browser can reach Switchyard, derived from this app's own host. */
export function ssoUrl(req: Request): string {
	if (process.env.FLEET_SSO_URL) return process.env.FLEET_SSO_URL.replace(/\/$/, '');
	const url = new URL(requestOrigin(req));
	const host = url.hostname;
	if (
		host === 'localhost' ||
		host === '127.0.0.1' ||
		host === '0.0.0.0' ||
		host === '::1' ||
		host === '[::1]' ||
		host.endsWith('.local')
	) {
		return `${url.protocol}//127.0.0.1:5050`;
	}
	const parts = host.split('.');
	if (parts.length > 1) return `${url.protocol}//switchyard.${parts.slice(1).join('.')}`;
	return url.origin;
}

export function localPath(raw: string | null): string {
	if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\')) return '/';
	if (raw.startsWith('/api/auth/')) return '/';
	return raw;
}

/** Unsigned login state (same `u:` fallback fleet-auth uses when no key is set). */
export function signState(next: string): string {
	return `u:${Buffer.from(next, 'utf8').toString('base64url')}`;
}

export function readState(state: string): string {
	if (state.startsWith('u:')) {
		try {
			return localPath(Buffer.from(state.slice(2), 'base64url').toString('utf8'));
		} catch {
			return '/';
		}
	}
	return '/';
}

function cookieSecure(req: Request): boolean {
	const proto = (req.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
	if (proto === 'https') return true;
	const host = (req.headers.get('x-forwarded-host') || req.headers.get('host') || '').toLowerCase();
	return host.includes('.ts.net');
}

export function fleetCookie(req: Request, token: string) {
	return {
		name: FLEET_SESSION_COOKIE,
		value: token,
		options: {
			httpOnly: true,
			sameSite: 'lax' as const,
			secure: cookieSecure(req),
			path: '/',
			maxAge: COOKIE_MAX_AGE
		}
	};
}

/** Timing-safe-ish compare for Bearer keys. */
export function keysEqual(a: string, b: string): boolean {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}

/** Bearer credential from Authorization or x-api-key, checked against the app key. */
export function serviceAuthed(req: Request): boolean {
	const auth = req.headers.get('authorization') || '';
	const bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
	const headerKey = (req.headers.get('x-api-key') || '').trim();
	const expected = appKey();
	if (!expected) return false;
	return (!!bearer && keysEqual(bearer, expected)) || (!!headerKey && keysEqual(headerKey, expected));
}
