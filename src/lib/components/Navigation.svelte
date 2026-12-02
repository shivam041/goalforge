<script lang="ts">
	import { NAV_ITEMS } from '#lib/forge/nav.ts';
	import { page } from '$app/state';

	const active = $derived(page.url.pathname);
</script>

<!-- Mobile dock -->
<nav
	class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-iron-950/45 backdrop-blur-2xl border-t border-white/[0.08]
		px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
	aria-label="Primary"
>
	<div class="grid grid-cols-4">
		{#each NAV_ITEMS as item}
			{@const isActive = item.href === '/' ? active === '/' : active.startsWith(item.href)}
			<a
				href={item.href}
				class="flex flex-col items-center gap-1 py-2 rounded-md transition-colors
					{isActive ? 'text-torch-300' : 'text-ash active:text-ink'}"
				aria-current={isActive ? 'page' : undefined}
			>
				<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" d={item.icon} />
				</svg>
				<span class="stamp text-[9px]">{item.command}</span>
				{#if isActive}
					<span class="w-4 h-[3px] rounded-full bg-torch-400 shadow-torch"></span>
				{:else}
					<span class="w-4 h-[3px]"></span>
				{/if}
			</a>
		{/each}
	</div>
</nav>
