<script lang="ts">
	interface Props {
		class?: string;
		lines?: number;
	}

	let { class: className = '', lines = 1 }: Props = $props();
</script>

{#each Array(lines) as _, i}
	<div
		class="rounded bg-iron-200 animate-pulse {i === lines - 1 && lines > 1 ? 'w-2/3' : 'w-full'} {className}"
		style="height: 0.9em"
	></div>
{/each}
