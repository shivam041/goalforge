<script lang="ts">
	import { type Snippet } from 'svelte';
	import { fade, fly } from 'svelte/transition';

	interface Props {
		open?: boolean;
		title?: string;
		size?: 'sm' | 'md' | 'lg';
		onclose?: () => void;
		children: Snippet;
	}

	let { open = $bindable(false), title = '', size = 'md', onclose, children }: Props = $props();

	const sizeClasses = $derived({ sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl' }[size]);

	function handleClose() {
		open = false;
		onclose?.();
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && open) handleClose();
	}}
/>

{#if open}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-iron-950/60 backdrop-blur-md"
		transition:fade={{ duration: 160 }}
	>
		<button
			class="absolute inset-0 w-full h-full cursor-default"
			aria-label="Dismiss"
			onclick={handleClose}
		></button>
		<div
			role="dialog"
			aria-modal="true"
			aria-label={title || 'dialog'}
			tabindex="-1"
			class="plate plate-rivets grain relative w-full {sizeClasses} overflow-hidden"
			transition:fly={{ y: 18, duration: 240 }}
		>
			{#if title}
				<div class="flex items-center gap-3 px-5 py-3.5 border-b border-iron-600">
					<span class="stamp-torch">◈</span>
					<h2 class="font-display font-semibold text-ink uppercase tracking-wide">{title}</h2>
					<div class="flex-1"></div>
					<button
						onclick={handleClose}
						class="stamp hover:text-heat-ember transition-colors p-1.5 -m-1"
						aria-label="Close"
					>
						esc ✕
					</button>
				</div>
			{/if}
			<div class="p-6">
				{@render children()}
			</div>
		</div>
	</div>
{/if}
