<script lang="ts">
	type Size = 'sm' | 'md' | 'lg';
	type Variant = 'primary' | 'success' | 'warning' | 'danger';

	interface Props {
		value: number;
		max?: number;
		size?: Size;
		variant?: Variant;
		showLabel?: boolean;
		animated?: boolean;
		class?: string;
	}

	let {
		value,
		max = 100,
		size = 'md',
		variant = 'primary',
		showLabel = false,
		animated = true,
		class: className = ''
	}: Props = $props();

	const percentage = $derived(Math.min(Math.max((value / max) * 100, 0), 100));

	const sizeClasses = {
		sm: 'h-2',
		md: 'h-3',
		lg: 'h-4'
	};

	const variantClasses = {
		primary: 'bg-primary-600',
		success: 'bg-success-600',
		warning: 'bg-warning-600',
		danger: 'bg-danger-600'
	};
</script>

<div class="space-y-1">
	{#if showLabel}
		<div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
			<span>{Math.round(percentage)}%</span>
			<span>{value} / {max}</span>
		</div>
	{/if}
	
	<div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden {sizeClasses[size]} {className}">
		<div 
			class="h-full {variantClasses[variant]} rounded-full transition-all duration-500 ease-out {animated ? 'shimmer' : ''}"
			style="width: {percentage}%"
		></div>
	</div>
</div>
