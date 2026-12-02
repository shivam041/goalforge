<script lang="ts">
	import '../app.css';
	import Header from '#lib/components/Header.svelte';
	import Navigation from '#lib/components/Navigation.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>GoalForge — the forge floor</title>
	<meta name="description" content="A working forge for your goals — heats in progress, strikes logged, workpieces quenched." />
</svelte:head>

<div class="min-h-screen bg-iron-900 text-ink">
	<Header />
	<Navigation />

	<main class="md:pl-[76px] pb-24 md:pb-10">
		{@render children()}
	</main>
</div>
