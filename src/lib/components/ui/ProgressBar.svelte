<script lang="ts">
	type Size = 'sm' | 'md' | 'lg';
	type Variant = 'neon' | 'success' | 'warning' | 'danger' | 'cyan';

	interface Props {
		value: number;
		max?: number;
		size?: Size;
		variant?: Variant;
		showLabel?: boolean;
		glow?: boolean;
		class?: string;
	}

	let {
		value,
		max = 100,
		size = 'md',
		variant = 'neon',
		showLabel = false,
		glow = true,
		class: className = ''
	}: Props = $props();

	const percentage = $derived(Math.min(Math.max((value / max) * 100, 0), 100));

	const sizeClasses = $derived({
		sm: 'h-1.5',
		md: 'h-2',
		lg: 'h-3'
	}[size]);

	const variantClasses = $derived({
		neon: 'from-neon-400 to-cyan-400',
		success: 'from-success-500 to-success-600',
		warning: 'from-warning-500 to-warning-600',
		danger: 'from-danger-500 to-danger-600',
		cyan: 'from-cyan-400 to-cyan-500'
	}[variant]);
</script>

<div class="space-y-1">
	{#if showLabel}
		<div class="flex justify-between text-xs font-mono text-gray-400">
			<span>{Math.round(percentage)}%</span>
			<span>{value} / {max}</span>
		</div>
	{/if}
	
	<div class="progress-bar {sizeClasses} {className}">
		<div 
			class="progress-fill bg-gradient-to-r {variantClasses} {glow ? 'neon-box-glow' : ''}"
			style="width: {percentage}%"
		></div>
	</div>
</div>
