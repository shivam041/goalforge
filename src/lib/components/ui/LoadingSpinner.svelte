<script lang="ts">
	interface Props {
		size?: 'sm' | 'md' | 'lg';
		label?: string;
	}

	let { size = 'md', label = '' }: Props = $props();
	const s = $derived({ sm: 'w-4 h-4', md: 'w-7 h-7', lg: 'w-10 h-10' }[size]);
</script>

<div class="flex items-center gap-3" role="status" aria-live="polite">
	<div class="{s} relative">
		<div class="absolute inset-0 rounded-full border-2 border-iron-600"></div>
		<div
			class="absolute inset-0 rounded-full border-2 border-transparent border-t-heat-ember animate-spin"
			style="animation-duration: 0.8s"
		></div>
	</div>
	{#if label}
		<span class="stamp">{label}</span>
	{/if}
</div>
