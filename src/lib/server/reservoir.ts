/**
 * Reservoir client — OpenAI-compatible calls into the fleet free LLM gateway.
 * Env: RESERVOIR_URL (injected by `needs: [reservoir]`), RESERVOIR_KEY,
 * or ~/.config/reservoir/keys/goalforge.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const APP_ID = 'goalforge';

export function reservoirUrl(): string {
	return (process.env.RESERVOIR_URL?.trim() || 'http://127.0.0.1:5136').replace(/\/$/, '');
}

export function reservoirKey(): string {
	const env = process.env.RESERVOIR_KEY?.trim();
	if (env) return env;
	try {
		return fs.readFileSync(path.join(os.homedir(), '.config', 'reservoir', 'keys', APP_ID), 'utf8').trim();
	} catch {
		return '';
	}
}

export interface ChatMsg {
	role: 'system' | 'user' | 'assistant';
	content: string;
}

export async function reservoirChat(
	messages: ChatMsg[],
	opts: { profile?: string; temperature?: number; maxTokens?: number; timeoutMs?: number; json?: boolean } = {}
): Promise<string> {
	const key = reservoirKey();
	if (!key) throw new Error('no_reservoir_key');
	const res = await fetch(`${reservoirUrl()}/v1/chat/completions`, {
		method: 'POST',
		headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
		body: JSON.stringify({
			model: `rsv:${opts.profile || 'balanced'}`,
			messages,
			temperature: opts.temperature ?? 0.4,
			max_tokens: opts.maxTokens ?? 700,
			...(opts.json ? { response_format: { type: 'json_object' } } : {})
		}),
		signal: AbortSignal.timeout(opts.timeoutMs ?? 60_000)
	});
	if (!res.ok) throw new Error(`reservoir_${res.status}`);
	const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
	return data.choices?.[0]?.message?.content?.trim() || '';
}
