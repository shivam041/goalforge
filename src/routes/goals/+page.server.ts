import { fail, redirect } from '@sveltejs/kit';
import { createGoal, listGoals } from '#lib/server/goals.ts';
import { fields, goalFormSchema } from '#lib/server/forms.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { goals: listGoals() };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const form = await request.formData();
		const parsed = goalFormSchema.safeParse(fields(form, ['title', 'description', 'category', 'unit', 'target', 'dueDate', 'milestones']));
		if (!parsed.success) {
			return fail(400, {
				createError: parsed.error.issues[0]?.message || 'Bad input',
				values: fields(form, ['title', 'description', 'category', 'unit', 'target', 'dueDate'])
			});
		}
		const { milestones: raw, ...rest } = parsed.data;
		const id = createGoal({
			...rest,
			milestones: raw
				.split('\n')
				.map((m) => m.trim())
				.filter(Boolean)
				.slice(0, 12)
		});
		throw redirect(303, `/goals/${id}`);
	}
};
