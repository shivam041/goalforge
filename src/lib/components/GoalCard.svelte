<script lang="ts">
	import { heatClass, heatLabel, countup, parseDay } from '#lib/forge/sparks.ts';

	interface Goal {
		id: string;
		title: string;
		description: string;
		progress: number;
		status: 'active' | 'paused' | 'completed' | 'at-risk';
		category: string;
		dueDate?: string | null;
		lastUpdate?: string | null;
	}

	interface Props {
		goal: Goal;
		index?: number;
	}

	let { goal, index = 0 }: Props = $props();

	const state = $derived(
		goal.status === 'completed' ? 'quenched'
		: goal.status === 'paused' ? 'cooling'
		: goal.status === 'at-risk' ? 'losing heat'
		: heatLabel(goal.progress)
	);

	const hot = $derived(goal.progress >= 60);
	const num = $derived(goal.progress >= 90 ? 'heat-white' : heatClass(goal.progress));

	function formatDate(dateStr?: string) {
		if (!dateStr) return '';
		const days = Math.ceil((parseDay(dateStr).getTime() - Date.now()) / 86400000);
		if (days === 0) return 'today';
		if (days === 1) return '1d';
		if (days > 0 && days < 7) return `${days}d`;
		if (days >= 7 && days < 30) return `${Math.ceil(days / 7)}w`;
		if (days >= 30) return `${Math.ceil(days / 30)}mo`;
		return 'overdue';
	}

	function formatLastStrike(dateStr?: string) {
		if (!dateStr) return '';
		const days = Math.floor((Date.now() - parseDay(dateStr).getTime()) / 86400000);
		if (days <= 0) return 'struck today';
		if (days === 1) return 'struck 1d ago';
		if (days < 30) return `struck ${days}d ago`;
		return `struck ${Math.floor(days / 30)}mo ago`;
	}
</script>

<a
	href="/goals/{goal.id}"
	class="bar-stock {num} group ignite-item"
	style="--ignite-delay: {index * 0.07}s"
>
	<div class="flex items-baseline gap-4 min-w-0">
		<span class="datum-label shrink-0">№{String(index + 1).padStart(2, '0')}</span>
		<h3 class="font-display font-semibold text-xl sm:text-2xl text-ink leading-tight md:truncate group-hover:text-heat-ember transition-colors duration-300">
			{goal.title}
		</h3>
		<span class="datum-label hidden md:inline shrink-0">{goal.category} · {state}</span>
		<span
			class="ml-auto shrink-0 font-display font-bold mono-num leading-none
				{hot ? 'text-heat-ember text-glow-heat' : 'text-torch-600'}"
			style="font-size: clamp(2rem, 4vw, 3rem)"
		>
			<span use:countup={Math.round(goal.progress)}>0</span>°
		</span>
	</div>
	<div class="mt-3 flex items-baseline gap-5">
		<p class="text-sm text-smoke leading-snug line-clamp-1 flex-1 min-w-0">{goal.description}</p>
		{#if goal.dueDate}<span class="datum-label shrink-0">quench {formatDate(goal.dueDate)}</span>{/if}
		{#if goal.lastUpdate}<span class="datum-label shrink-0 hidden sm:inline">{formatLastStrike(goal.lastUpdate)}</span>{/if}
	</div>
</a>
