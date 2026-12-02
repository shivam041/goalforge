<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'terminal' | 'elevated' | 'minimal';

	interface Props {
		variant?: Variant;
		hoverable?: boolean;
		class?: string;
		onclick?: (e: MouseEvent) => void;
		children: Snippet;
	}

	let {
		variant = 'terminal',
		hoverable = false,
		class: className = '',
		onclick,
		children
	}: Props = $props();

	const variantClasses = $derived({
		terminal: 'terminal-card',
		elevated: 'terminal-card-elevated',
		minimal: 'bg-dark-bg-secondary/50 border border-gray-800/50 rounded-lg p-6'
	}[variant]);

	const hoverClasses = $derived(hoverable ? 'hover-glow hover:border-neon-400/30 cursor-pointer transition-all duration-300' : '');
	
	const classes = $derived(`${variantClasses} ${hoverClasses} ${className}`);
</script>

{#if onclick}
	<button class={classes} onclick={onclick} type="button">
		{@render children()}
	</button>
{:else}
	<div class={classes}>
		{@render children()}
	</div>
{/if}
