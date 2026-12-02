<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
	type Size = 'sm' | 'md' | 'lg';

	interface Props {
		variant?: Variant;
		size?: Size;
		disabled?: boolean;
		loading?: boolean;
		type?: 'button' | 'submit' | 'reset';
		onclick?: (e: MouseEvent) => void;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		disabled = false,
		loading = false,
		type = 'button',
		onclick,
		class: className = '',
		children
	}: Props = $props();

	const baseClasses = 'btn relative overflow-hidden group';
	
	const variantClasses = $derived({
		primary: 'btn-primary',
		secondary: 'btn-secondary',
		ghost: 'btn-ghost',
		outline: 'btn-outline',
		danger: 'bg-danger-500/20 hover:bg-danger-500/30 text-danger-400 border border-danger-500/50 hover:border-danger-500'
	}[variant]);

	const sizeClasses = $derived({
		sm: 'px-3 py-1.5 text-sm',
		md: 'px-4 py-2.5 text-sm',
		lg: 'px-6 py-3 text-base'
	}[size]);

	const classes = $derived(`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`);
</script>

<button 
	{type}
	class={classes}
	disabled={disabled || loading}
	onclick={onclick}
>
	{#if loading}
		<div class="absolute inset-0 flex items-center justify-center bg-inherit">
			<svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
				<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
				<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
			</svg>
		</div>
		<span class="opacity-0">
			{@render children()}
		</span>
	{:else}
		{@render children()}
	{/if}
</button>
