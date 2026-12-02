<script lang="ts">
	interface NavItem {
		name: string;
		href: string;
		icon: string;
	}

	const navItems: NavItem[] = [
		{ name: 'Dashboard', href: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
		{ name: 'Goals', href: '/goals', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
		{ name: 'Timeline', href: '/timeline', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
		{ name: 'Insights', href: '/insights', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
	];

	let { currentPath = '/' } = $props();

	function isActive(href: string) {
		if (typeof window === 'undefined') return href === currentPath;
		return window.location.pathname === href;
	}
</script>

<!-- Desktop Navigation -->
<nav class="hidden md:flex items-center gap-1 glass rounded-full px-2 py-2">
	{#each navItems as item}
		<a
			href={item.href}
			class="relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 {isActive(item.href) 
				? 'text-white' 
				: 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
			}"
		>
			{#if isActive(item.href)}
				<span class="absolute inset-0 gradient-primary rounded-full"></span>
			{/if}
			<svg class="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={item.icon} />
			</svg>
			<span class="font-medium relative z-10">{item.name}</span>
		</a>
	{/each}
</nav>

<!-- Mobile Navigation -->
<nav class="md:hidden fixed bottom-0 left-0 right-0 glass-strong border-t border-gray-200 dark:border-gray-700 px-4 py-3 z-40">
	<div class="flex items-center justify-around">
		{#each navItems as item}
			<a
				href={item.href}
				class="flex flex-col items-center gap-1 p-2 transition-colors {isActive(item.href)
					? 'text-primary-600 dark:text-primary-400'
					: 'text-gray-600 dark:text-gray-400'
				}"
			>
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={item.icon} />
				</svg>
				<span class="text-xs font-medium">{item.name}</span>
			</a>
		{/each}
	</div>
</nav>
