<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
	type Size = 'sm' | 'md' | 'lg';

	interface Props {
		variant?: Variant;
		size?: Size;
		dot?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		dot = false,
		class: className = '',
		children
	}: Props = $props();

	const variantClasses = {
		primary: 'badge-primary',
		secondary: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
		success: 'badge-success',
		warning: 'badge-warning',
		danger: 'badge-danger'
	};

	const sizeClasses = {
		sm: 'text-xs px-2 py-0.5',
		md: 'text-sm px-2.5 py-1',
		lg: 'text-base px-3 py-1.5'
	};

	const classes = `badge ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
</script>

<span class={classes}>
	{#if dot}
		<span class="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
	{/if}
	{@render children()}
</span>
