<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'plate' | 'inset' | 'bare' | 'heat';
	type Padding = 'none' | 'sm' | 'md' | 'lg';

	interface Props {
		variant?: Variant;
		padding?: Padding;
		rivets?: boolean;
		hoverable?: boolean;
		class?: string;
		onclick?: (e: MouseEvent) => void;
		onkeydown?: (e: KeyboardEvent) => void;
		children: Snippet;
	}

	let {
		variant = 'plate',
		padding = 'md',
		rivets = false,
		hoverable = false,
		class: className = '',
		onclick,
		onkeydown,
		children
	}: Props = $props();

	const base = $derived(
		{
			plate: 'plate',
			inset: 'plate-inset',
			bare: '',
			heat: 'plate heat-glow'
		}[variant]
	);

	const pad = $derived(
		{ none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' }[padding]
	);
</script>

{#if onclick}
	<div
		role="button"
		tabindex="0"
		class="{base} {rivets ? 'plate-rivets' : ''} {pad} {hoverable
			? 'hover:border-torch-400/40 transition-colors cursor-pointer'
			: ''} {className}"
		{onclick}
		{onkeydown}
	>
		{@render children()}
	</div>
{:else}
	<div
		class="{base} {rivets ? 'plate-rivets' : ''} {pad} {hoverable
			? 'hover:border-torch-400/40 transition-colors'
			: ''} {className}"
	>
		{@render children()}
	</div>
{/if}
