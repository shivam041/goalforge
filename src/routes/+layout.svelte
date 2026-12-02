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

<div class="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50/20 to-accent-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
	<Header />
	
	<main class="pb-20 md:pb-8">
		{@render children()}
	</main>
</div>
