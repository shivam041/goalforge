<script lang="ts">
	import { type Snippet } from 'svelte';

	type Variant = 'glass' | 'flat' | 'elevated' | 'gradient';

	interface Props {
		variant?: Variant;
		hoverable?: boolean;
		class?: string;
		onclick?: (e: MouseEvent) => void;
		children: Snippet;
	}

	let {
		variant = 'glass',
		hoverable = false,
		class: className = '',
		onclick,
		children
	}: Props = $props();

	const variantClasses = {
		glass: 'glass shadow-lg',
		flat: 'card-flat',
		elevated: 'bg-white dark:bg-gray-800 shadow-xl',
		gradient: 'gradient-primary text-white'
	};

	const hoverClasses = hoverable ? 'hover:scale-[1.02] hover:shadow-2xl cursor-pointer' : '';
	
	const classes = `rounded-2xl p-6 transition-all duration-300 ${variantClasses[variant]} ${hoverClasses} ${className}`;
</script>

<div class={classes} onclick={onclick} role={onclick ? 'button' : undefined} tabindex={onclick ? 0 : undefined}>
	{@render children()}
</div>
