<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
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
	
	const variantClasses = {
		primary: 'btn-primary',
		secondary: 'btn-secondary',
		ghost: 'btn-ghost',
		danger: 'bg-danger-600 hover:bg-danger-700 text-white shadow-lg shadow-danger-500/30',
		success: 'bg-success-600 hover:bg-success-700 text-white shadow-lg shadow-success-500/30'
	};

	const sizeClasses = {
		sm: 'px-3 py-1.5 text-sm',
		md: 'px-4 py-2.5 text-base',
		lg: 'px-6 py-3 text-lg'
	};

	const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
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
	
	<!-- Ripple effect -->
	<span class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
		<span class="absolute inset-0 bg-white/10 rounded-lg transform scale-0 group-active:scale-100 transition-transform origin-center"></span>
	</span>
</button>
