<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'neon' | 'success' | 'warning' | 'danger' | 'cyan' | 'purple' | 'secondary';
	type Size = 'sm' | 'md' | 'lg';

	interface Props {
		variant?: Variant;
		size?: Size;
		dot?: boolean;
		pulse?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'neon',
		size = 'md',
		dot = false,
		pulse = false,
		class: className = '',
		children
	}: Props = $props();

	const variantClasses = $derived({
		neon: 'badge-neon',
		success: 'badge-success',
		warning: 'badge-warning',
		danger: 'badge-danger',
		cyan: 'badge-cyan',
		purple: 'badge-purple',
		secondary: 'bg-dark-bg-tertiary text-gray-400 border border-gray-800'
	}[variant]);

	const sizeClasses = $derived({
		sm: 'text-xs px-2 py-0.5',
		md: 'text-xs px-2.5 py-1',
		lg: 'text-sm px-3 py-1.5'
	}[size]);

	const classes = $derived(`badge font-mono ${variantClasses} ${sizeClasses} ${className}`);
</script>

<span class={classes}>
	{#if dot}
		<span class="w-1.5 h-1.5 rounded-full bg-current {pulse ? 'animate-pulse' : ''}"></span>
	{/if}
	{@render children()}
</span>
