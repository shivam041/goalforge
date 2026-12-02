/**
 * Form-edge validation for the forge's mutations. Zod schemas parse
 * FormData into typed goal input; anything else fails with field errors.
 */
import { z } from 'zod';
import { CATEGORIES } from '#lib/forge/types.ts';

const dateRe = /^\d{4}-\d{2}-\d{2}$/;

export const goalFormSchema = z.object({
	title: z.string().trim().min(1, 'Name the workpiece').max(140),
	description: z.string().trim().max(600).default(''),
	category: z.enum(CATEGORIES),
	unit: z.string().trim().max(12).default(''),
	target: z
		.string()
		.trim()
		.transform((v) => (v === '' ? null : Number(v)))
		.pipe(z.number().positive().max(1e9).nullable()),
	dueDate: z
		.string()
		.trim()
		.transform((v) => (v === '' ? null : v))
		.pipe(z.string().regex(dateRe, 'Date must be YYYY-MM-DD').nullable()),
	milestones: z.string().trim().max(1200).default('')
});

export const strikeSchema = z.object({
	value: z
		.string()
		.trim()
		.min(1, 'Give the strike a reading')
		.transform(Number)
		.pipe(z.number().finite().min(0).max(1e9)),
	note: z.string().trim().max(300).default('')
});

export const lineItemSchema = z.object({
	title: z.string().trim().min(1, 'Name it').max(160),
	date: z
		.string()
		.trim()
		.transform((v) => (v === '' ? null : v))
		.pipe(z.string().regex(dateRe, 'Date must be YYYY-MM-DD').nullable())
});

export function fields(form: FormData, keys: string[]): Record<string, string> {
	return Object.fromEntries(keys.map((k) => [k, String(form.get(k) ?? '')]));
}
