<script lang="ts">
	import Badge from './ui/Badge.svelte';
	import ProgressBar from './ui/ProgressBar.svelte';
	import { heatClass, heatLabel } from '#lib/forge/sparks.ts';

	interface Goal {
		id: string;
		title: string;
		description: string;
		progress: number;
		status: 'active' | 'paused' | 'completed' | 'at-risk';
		category: string;
		dueDate?: string;
		lastUpdate?: string;
	}

	interface Props {
		goal: Goal;
		index?: number;
		onclick?: () => void;
	}

	let { goal, index = 0, onclick }: Props = $props();

	const state = $derived(
		goal.status === 'completed'
			? { variant: 'cool' as const, label: 'quenched' }
			: goal.status === 'paused'
				? { variant: 'cold' as const, label: 'cooled' }
				: goal.status === 'at-risk'
					? { variant: 'heat' as const, label: 'losing heat' }
					: { variant: 'torch' as const, label: heatLabel(goal.progress) }
	);

	function formatDate(dateStr?: string) {
		if (!dateStr) return '';
		const days = Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86400000);
		if (days === 0) return 'today';
		if (days === 1) return '1d';
		if (days > 0 && days < 7) return `${days}d`;
		if (days >= 7 && days < 30) return `${Math.ceil(days / 7)}w`;
		if (days >= 30) return `${Math.ceil(days / 30)}mo`;
		return 'overdue';
	}

	function formatLastStrike(dateStr?: string) {
		if (!dateStr) return '';
		const days = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
		if (days <= 0) return 'struck today';
		if (days === 1) return 'struck 1d ago';
		if (days < 30) return `struck ${days}d ago`;
		return `struck ${Math.floor(days / 30)}mo ago`;
	}
</script>

<a
	href="/goals/{goal.id}"
	class="plate grain block p-5 group transition-all duration-150 relative overflow-hidden
		hover:border-torch-400/40 hover:-translate-y-0.5 ignite-item"
	style="--ignite-delay: {index * 0.07}s"
>
	<!-- heat edge: the bar stock's glowing face -->
	<div
		class="absolute left-0 top-0 bottom-0 w-[3px] {heatClass(goal.progress)}"
		style="background: linear-gradient(180deg, var(--hb-to), var(--hb-from));
			box-shadow: 0 0 8px var(--hb-glow)"
	></div>

	<div class="flex items-start justify-between gap-4 pl-2">
		<div class="flex-1 min-w-0">
			<div class="flex items-center gap-2 mb-1.5">
				<span class="stamp">№ {String(index + 1).padStart(2, '0')}</span>
				<Badge variant={state.variant} size="sm" pulse={goal.status === 'active'}>{state.label}</Badge>
			</div>
			<h3 class="font-display font-semibold text-lg text-ink leading-snug group-hover:text-torch-200 transition-colors">
				{goal.title}
			</h3>
			<p class="text-sm text-smoke mt-1 line-clamp-2">{goal.description}</p>
		</div>

		<!-- Temperature readout -->
		<div class="shrink-0 text-right">
			<div class="font-display font-bold text-3xl mono-num {goal.progress >= 60 ? 'text-heat-amber text-glow-heat' : 'text-torch-300'}">
				{Math.round(goal.progress)}<span class="text-sm text-smoke">%</span>
			</div>
			<div class="stamp mt-0.5">{goal.category}</div>
		</div>
	</div>

	<div class="mt-4 pl-2">
		<ProgressBar value={goal.progress} size="sm" />
	</div>

	<div class="mt-3 pl-2 flex items-center justify-between stamp">
		{#if goal.dueDate}
			<span>quench by {formatDate(goal.dueDate)}</span>
		{:else}
			<span></span>
		{/if}
		{#if goal.lastUpdate}
			<span class="text-ash">{formatLastStrike(goal.lastUpdate)}</span>
		{/if}
	</div>
</a>
