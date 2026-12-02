import { error, fail, redirect } from '@sveltejs/kit';
import {
	addAction,
	addMilestone,
	getGoal,
	logStrike,
	meltGoal,
	setStatus,
	toggleAction,
	toggleMilestone,
	updateGoal
} from '#lib/server/goals.ts';
import { fields, goalFormSchema, lineItemSchema, strikeSchema } from '#lib/server/forms.ts';
import { forgeYearPlan } from '#lib/server/plan.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const goal = getGoal(params.id);
	if (!goal) throw error(404, 'No such workpiece on the rack');
	return { goal };
};

const goalKeys = ['title', 'description', 'category', 'unit', 'target', 'dueDate'];

export const actions: Actions = {
	strike: async ({ params, request }) => {
		const form = await request.formData();
		const parsed = strikeSchema.safeParse(fields(form, ['value', 'note']));
		if (!parsed.success) return fail(400, { strikeError: parsed.error.issues[0]?.message || 'Bad reading' });
		logStrike(params.id, parsed.data.value, parsed.data.note);
	},
	update: async ({ params, request }) => {
		const form = await request.formData();
		const parsed = goalFormSchema.safeParse({ ...fields(form, goalKeys), milestones: '' });
		if (!parsed.success) return fail(400, { editError: parsed.error.issues[0]?.message || 'Bad input' });
		const { milestones: _m, ...rest } = parsed.data;
		updateGoal(params.id, rest);
	},
	pause: async ({ params }) => setStatus(params.id, 'paused'),
	resume: async ({ params }) => setStatus(params.id, 'active'),
	melt: async ({ params }) => {
		meltGoal(params.id);
		throw redirect(303, '/goals');
	},
	toggleMilestone: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (id) toggleMilestone(id);
	},
	addMilestone: async ({ params, request }) => {
		const form = await request.formData();
		const parsed = lineItemSchema.safeParse(fields(form, ['title', 'date']));
		if (!parsed.success) return fail(400, { msError: parsed.error.issues[0]?.message || 'Bad input' });
		addMilestone(params.id, parsed.data.title, parsed.data.date);
	},
	toggleAction: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (id) toggleAction(id);
	},
	addAction: async ({ params, request }) => {
		const form = await request.formData();
		const parsed = lineItemSchema.safeParse(fields(form, ['title', 'date']));
		if (!parsed.success) return fail(400, { actError: parsed.error.issues[0]?.message || 'Bad input' });
		addAction(params.id, parsed.data.title, parsed.data.date);
	},
	planYear: async ({ params }) => {
		return { yearPlan: await forgeYearPlan(params.id) };
	}
};
