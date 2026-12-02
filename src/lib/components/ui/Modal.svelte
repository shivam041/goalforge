<script lang="ts">
	import { type Snippet } from 'svelte';
	import { fade, scale } from 'svelte/transition';

	interface Props {
		open?: boolean;
		title?: string;
		size?: 'sm' | 'md' | 'lg' | 'xl';
		onclose?: () => void;
		children: Snippet;
	}

	let {
		open = $bindable(false),
		title = '',
		size = 'md',
		onclose,
		children
	}: Props = $props();

	const sizeClasses = $derived({
		sm: 'max-w-md',
		md: 'max-w-lg',
		lg: 'max-w-2xl',
		xl: 'max-w-4xl'
	}[size]);

	function handleClose() {
		open = false;
		onclose?.();
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			handleClose();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) {
			handleClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div 
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
		transition:fade={{ duration: 200 }}
		onclick={handleBackdropClick}
		role="dialog"
		aria-modal="true"
		tabindex="-1"
	>
		<div 
			class="terminal-card-elevated w-full {sizeClasses} overflow-hidden animate-scale-in"
			transition:scale={{ duration: 200, start: 0.95 }}
		>
			{#if title}
				<div class="terminal-chrome">
					<div class="terminal-dot bg-danger-500"></div>
					<div class="terminal-dot bg-warning-500"></div>
					<div class="terminal-dot bg-success-500"></div>
					<span class="text-xs font-mono text-gray-500 ml-2">{title.toLowerCase().replace(/\s+/g, '_')}.modal</span>
					<div class="flex-1"></div>
					<button
						onclick={handleClose}
						class="text-gray-500 hover:text-neon-400 transition-colors p-1 rounded hover:bg-dark-bg-primary"
						aria-label="Close modal"
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>
			{/if}
			
			<div class="p-6">
				{@render children()}
			</div>
		</div>
	</div>
{/if}
