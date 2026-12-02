<script lang="ts">
	type Variant = 'text' | 'circular' | 'rectangular';

	interface Props {
		variant?: Variant;
		width?: string;
		height?: string;
		class?: string;
	}

	let {
		variant = 'rectangular',
		width = '100%',
		height = variant === 'text' ? '1rem' : '4rem',
		class: className = ''
	}: Props = $props();

	const variantClasses = {
		text: 'rounded',
		circular: 'rounded-full',
		rectangular: 'rounded-lg'
	};
</script>

<div 
	class="skeleton {variantClasses[variant]} {className}"
	style="width: {width}; height: {height}"
></div>
