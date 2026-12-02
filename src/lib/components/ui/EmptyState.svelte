<script lang="ts">
	import { type Snippet } from 'svelte';
	import Button from './Button.svelte';

	interface Props {
		title: string;
		description?: string;
		icon?: Snippet;
		actionLabel?: string;
		onaction?: () => void;
	}

	let {
		title,
		description = '',
		icon,
		actionLabel = '',
		onaction
	}: Props = $props();
</script>

<div class="text-center py-12">
	{#if icon}
		<div class="mb-4">
			{@render icon()}
		</div>
	{:else}
		<svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
		</svg>
	{/if}
	
	<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
	
	{#if description}
		<p class="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">{description}</p>
	{/if}
	
	{#if actionLabel && onaction}
		<Button variant="primary" onclick={onaction}>
			{actionLabel}
		</Button>
	{/if}
</div>
