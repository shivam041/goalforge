<script lang="ts">
	import { heatClass } from '#lib/forge/sparks.ts';

	type Size = 'sm' | 'md' | 'lg';

	interface Props {
		value: number;
		size?: Size;
		showValue?: boolean;
		class?: string;
	}

	let { value, size = 'md', showValue = false, class: className = '' }: Props = $props();

	const v = $derived(Math.max(0, Math.min(100, value)));
	const heat = $derived(heatClass(v));
	const h = $derived({ sm: 'h-1', md: 'h-1.5', lg: 'h-2.5' }[size]);
</script>

<div class="flex items-center gap-3 {className}" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
	<div class="heatbar {h} flex-1 {heat}">
		<div class="heatbar-fill {v >= 60 ? 'hot' : ''} {heat}" style="width: {v}%"></div>
		{#if v >= 90}
			<div class="absolute -right-0.5 -top-0.5 w-2 h-2 rounded-full bg-heat-whitehot animate-heat-pulse"></div>
		{/if}
	</div>
	{#if showValue}
		<span class="font-mono text-xs text-smoke mono-num w-10 text-right">{Math.round(v)}%</span>
	{/if}
</div>
