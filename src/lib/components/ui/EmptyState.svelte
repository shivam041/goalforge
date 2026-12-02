<script lang="ts">
	import { type Snippet } from 'svelte';

	interface Props {
		title: string;
		message?: string;
		children?: Snippet;
	}

	let { title, message = '', children }: Props = $props();
</script>

<div class="plate-inset grain text-center py-14 px-6">
	<div class="mx-auto w-12 h-12 mb-5 rounded border-2 border-dashed border-iron-500 flex items-center justify-center">
		<span class="stamp text-iron-500 text-lg">◇</span>
	</div>
	<h3 class="font-display font-semibold text-ink uppercase tracking-wide mb-2">{title}</h3>
	{#if message}
		<p class="text-sm text-smoke max-w-sm mx-auto">{message}</p>
	{/if}
	{#if children}
		<div class="mt-6">
			{@render children()}
		</div>
	{/if}
</div>
