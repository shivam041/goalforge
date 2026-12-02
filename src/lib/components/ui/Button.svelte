<script lang="ts">
	import { type Snippet } from 'svelte';
	import { sparks } from '#lib/forge/sparks.ts';

	type Variant = 'torch' | 'heat' | 'ghost' | 'plate';
	type Size = 'sm' | 'md' | 'lg';

	interface Props {
		variant?: Variant;
		size?: Size;
		href?: string;
		disabled?: boolean;
		strike?: boolean;
		class?: string;
		type?: 'button' | 'submit';
		onclick?: (e: MouseEvent) => void;
		children: Snippet;
	}

	let {
		variant = 'plate',
		size = 'md',
		href,
		disabled = false,
		strike = true,
		class: className = '',
		type = 'button',
		onclick,
		children
	}: Props = $props();

	const classes = $derived(
		`${{ torch: 'btn-torch', heat: 'btn-heat', ghost: 'btn-ghost', plate: 'btn-plate' }[variant]} ${{ sm: 'text-xs px-3 py-2', md: 'text-sm', lg: 'text-base px-6 py-3' }[size]} relative overflow-visible ${className}`
	);
</script>

{#if href}
	<a {href} class={classes} use:sparks={strike}>
		{@render children()}
	</a>
{:else}
	<button {type} {disabled} class={classes} use:sparks={strike} {onclick}>
		{@render children()}
	</button>
{/if}
