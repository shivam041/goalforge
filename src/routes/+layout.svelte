<script lang="ts">
	import '../app.css';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>GoalForge - Your Life OS</title>
	<meta name="description" content="AI-powered life operating system to achieve your goals" />
</svelte:head>

<div class="min-h-screen bg-dark-bg-primary grid-pattern relative">
	<!-- Ambient glow effect -->
	<div class="fixed inset-0 pointer-events-none">
		<div class="absolute top-0 left-1/4 w-96 h-96 bg-neon-400/5 rounded-full blur-3xl"></div>
		<div class="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl"></div>
	</div>
	
	<Header />
	
	<main class="relative pb-20 md:pb-8">
		{@render children()}
	</main>
</div>
