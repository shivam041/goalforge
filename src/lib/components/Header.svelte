<script lang="ts">
	import { NAV_ITEMS } from '#lib/forge/nav.ts';
	import { page } from '$app/state';

	let showNotifications = $state(false);

	const notifications = [
		{ id: 1, title: 'Milestone struck', message: 'Emergency fund crossed $7,500 — the workpiece is nearly there', time: '2h ago', unread: true },
		{ id: 2, title: 'Cooling detected', message: 'Spanish hasn\'t been touched in 7 days — it\'s losing heat', time: '1d ago', unread: true },
		{ id: 3, title: 'Assay ready', message: 'November analysis is poured', time: '2d ago', unread: false },
	];

	const active = $derived(page.url.pathname);
</script>

<!-- Left forge rail (desktop) -->
<aside
	class="hidden md:flex fixed left-0 inset-y-0 w-[76px] z-50 flex-col items-center py-5
		bg-iron-950/45 backdrop-blur-2xl border-r border-white/[0.08]"
>
	<a href="/" class="group flex flex-col items-center gap-1.5 mb-8" aria-label="GoalForge home">
		<div
			class="w-11 h-11 plate flex items-center justify-center relative overflow-visible
				group-hover:border-heat-ember/60 transition-colors"
		>
			<svg viewBox="0 0 24 24" class="w-6 h-6 text-heat-amber transition-all duration-200 group-hover:text-heat-whitehot group-hover:drop-shadow-[0_0_8px_rgba(255,182,92,0.8)]" fill="currentColor">
				<path d="M13.5 0.5c.5 2.5-.5 4.5-2 6.5-1.6 2.2-3.5 4-3.5 7a5.5 5.5 0 0011 0c0-1.5-.5-2.8-1-4-.3.9-1 1.5-1.5 2-.2-3-1.8-9-3-11.5zM12 23.5c-2.5 0-4.5-2-4.5-4.5 0-1.8 1-3.2 2-4.5.3 1 1 1.8 1.5 2.2.8-.6 1.3-1.7 1-3.5 1.7 1.7 3.5 3.7 3.5 5.8 0 2.5-2 4.5-3.5 4.5z" />
			</svg>
			<span class="absolute -right-1 -top-1 w-2 h-2 rounded-full bg-heat-ember animate-heat-pulse"></span>
		</div>
		<span class="stamp text-[8px]">FORGE</span>
	</a>

	<nav class="flex flex-col items-center gap-2 flex-1" aria-label="Primary">
		{#each NAV_ITEMS as item}
			{@const isActive = item.href === '/' ? active === '/' : active.startsWith(item.href)}
			<a
				href={item.href}
				class="group relative w-12 h-12 rounded-md flex items-center justify-center transition-all duration-150
					{isActive
					? 'bg-iron-700 text-torch-300 shadow-torch'
					: 'text-ash hover:text-ink hover:bg-iron-800'}"
				aria-current={isActive ? 'page' : undefined}
				title={item.name}
			>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" d={item.icon} />
				</svg>
				<span
					class="absolute left-full ml-3 px-2 py-1 rounded plate text-[10px] font-mono whitespace-nowrap
						opacity-0 -translate-x-1 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0
						transition-all duration-150"
				>
					{item.name}
				</span>
				{#if isActive}
					<span class="absolute -left-[13px] top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-full bg-torch-400 shadow-torch"></span>
				{/if}
			</a>
		{/each}
	</nav>

	<div class="flex flex-col items-center gap-3">
		<div class="relative">
			<button
				onclick={() => (showNotifications = !showNotifications)}
				class="w-11 h-11 rounded-md flex items-center justify-center text-ash hover:text-ink hover:bg-iron-800 transition-all"
				aria-label="Notifications"
			>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 00-4-5.7V5a2 2 0 10-4 0v.3C7.7 6.2 6 8.4 6 11v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
				</svg>
				{#if notifications.some((n) => n.unread)}
					<span class="absolute top-2 right-2 w-2 h-2 rounded-full bg-heat-ember animate-heat-pulse"></span>
				{/if}
			</button>

			{#if showNotifications}
				<div class="absolute left-full bottom-0 ml-3 w-80 plate grain z-50">
					<div class="px-4 py-3 border-b border-iron-600 flex items-center justify-between">
						<span class="stamp-torch">heat · notices</span>
						<button class="stamp hover:text-ink" onclick={() => (showNotifications = false)}>esc</button>
					</div>
					<div class="max-h-80 overflow-y-auto">
						{#each notifications as n}
							<div class="px-4 py-3 border-b border-iron-700/60 last:border-0 {n.unread ? 'bg-torch-500/5' : ''}">
								<div class="flex items-start gap-2.5">
									{#if n.unread}
										<span class="w-1.5 h-1.5 rounded-full bg-heat-ember mt-1.5 animate-heat-pulse"></span>
									{/if}
									<div class="flex-1 min-w-0">
										<p class="text-sm font-medium text-ink">{n.title}</p>
										<p class="text-xs text-smoke mt-0.5">{n.message}</p>
										<p class="stamp mt-1.5">{n.time}</p>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/if}
		</div>

		<div class="w-10 h-10 rounded bg-gradient-to-br from-torch-500 to-quench flex items-center justify-center" title="Shivam">
			<span class="font-display font-bold text-iron-950 text-sm">SP</span>
		</div>
	</div>
</aside>

<!-- Mobile top strip -->
<header class="md:hidden sticky top-0 z-40 bg-iron-950/45 backdrop-blur-2xl border-b border-white/[0.08]">
	<div class="flex items-center justify-between h-14 px-4">
		<a href="/" class="flex items-center gap-2.5">
			<svg viewBox="0 0 24 24" class="w-6 h-6 text-heat-amber" fill="currentColor">
				<path d="M13.5 0.5c.5 2.5-.5 4.5-2 6.5-1.6 2.2-3.5 4-3.5 7a5.5 5.5 0 0011 0c0-1.5-.5-2.8-1-4-.3.9-1 1.5-1.5 2-.2-3-1.8-9-3-11.5z" />
			</svg>
			<span class="font-display font-bold uppercase tracking-wide text-ink">GoalForge</span>
		</a>
		<div class="flex items-center gap-2">
			<span class="stamp">forge lit</span>
			<span class="w-2 h-2 rounded-full bg-heat-ember animate-heat-pulse"></span>
		</div>
	</div>
</header>
