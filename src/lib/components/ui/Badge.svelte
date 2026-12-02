<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'torch' | 'heat' | 'cool' | 'cold' | 'straw' | 'plate';
	type Size = 'sm' | 'md';

	interface Props {
		variant?: Variant;
		size?: Size;
		pulse?: boolean;
		class?: string;
		children: Snippet;
	}

	let { variant = 'plate', size = 'md', pulse = false, class: className = '', children }: Props = $props();

	const classes = $derived(
		`stamp-plate inline-flex items-center gap-1.5 ${{
			torch: 'text-torch-300 border-torch-500/40 bg-torch-500/10',
			heat: 'text-heat-amber border-heat-ember/40 bg-heat-ember/10',
			straw: 'text-heat-straw border-heat-straw/40 bg-heat-straw/10',
			cool: 'text-quench border-quench/40 bg-quench/10',
			cold: 'text-ash border-iron-600 bg-iron-800',
			plate: 'text-smoke'
		}[variant]} ${{ sm: 'text-[9px]', md: '' }[size]} ${className}`
	);
</script>

<span class={classes}>
	{#if pulse}
		<span class="w-1.5 h-1.5 rounded-full bg-current animate-heat-pulse"></span>
	{/if}
	{@render children()}
</span>
