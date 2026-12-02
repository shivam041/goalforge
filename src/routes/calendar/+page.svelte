<script lang="ts">
	import { enhance } from '$app/forms';
	import { bandColor, fmtDay, parseDay } from '#lib/forge/sparks.ts';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	const DAY = 86400000;
	const [y, mo] = $derived(data.month.split('-').map(Number));
	const monthName = $derived(
		new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
	);
	const daysIn = $derived(new Date(Date.UTC(y, mo, 0)).getUTCDate());
	const lead = $derived((new Date(Date.UTC(y, mo - 1, 1)).getUTCDay() + 6) % 7);
	const cells = $derived(lead + daysIn <= 35 ? 35 : 42);

	const byDay = $derived.by(() => {
		const m = new Map<string, typeof data.items>();
		for (const it of data.items) {
			const arr = m.get(it.date) ?? [];
			arr.push(it);
			m.set(it.date, arr);
		}
		return m;
	});

	const dayIso = (i: number) => {
		const d = i - lead + 1;
		return d < 1 || d > daysIn ? null : `${data.month}-${String(d).padStart(2, '0')}`;
	};
	const today = new Date().toISOString().slice(0, 10);
	const prevMonth = $derived(`${mo === 1 ? y - 1 : y}-${String(mo === 1 ? 12 : mo - 1).padStart(2, '0')}`);
	const nextMonth = $derived(`${mo === 12 ? y + 1 : y}-${String(mo === 12 ? 1 : mo + 1).padStart(2, '0')}`);

	const upcoming = $derived(data.items.filter((i) => i.date >= today && i.kind !== 'strike').slice(0, 8));
	const monthItems = $derived(data.items.filter((i) => i.date.startsWith(data.month)));
	const smithCount = $derived(monthItems.filter((i) => i.origin === 'smith').length);

	const kindMark = (k: string) => (k === 'milestone' ? '●' : k === 'quench' ? '◆' : k === 'strike' ? '—' : '○');
</script>

<svelte:head><title>the pour — goalforge</title></svelte:head>

<!-- Datum strip -->
<header class="datum mb-8 ignite">
	<span class="datum-label">THE POUR · <strong>THE SMITH'S SCHEDULE</strong></span>
</header>

<div class="grid lg:grid-cols-[1fr_320px] gap-10 items-start">
	<section>
		<!-- Month head -->
		<div class="flex items-end justify-between mb-4">
			<h1 class="display-page">{monthName}<span class="text-ash">.</span></h1>
			<div class="flex items-center gap-2">
				<a href="/calendar?m={prevMonth}" class="btn-plate !px-3 !py-1.5" aria-label="Previous month">←</a>
				<a href="/calendar?m={today.slice(0, 7)}" class="btn-ghost !px-3 !py-1.5 stamp">now</a>
				<a href="/calendar?m={nextMonth}" class="btn-plate !px-3 !py-1.5" aria-label="Next month">→</a>
			</div>
		</div>

		<!-- Year strip -->
		<div class="flex gap-px mb-6 rounded-md overflow-hidden border border-ink/[0.08]">
			{#each Array.from({ length: 12 }, (_, i) => i + 1) as mm}
				{@const key = `${y}-${String(mm).padStart(2, '0')}`}
				<a href="/calendar?m={key}"
					class="flex-1 py-2 text-center stamp transition-colors {key === data.month ? 'bg-ink text-paper' : 'bg-white/50 text-ash hover:bg-ink/[0.05]'}"
					title="{key} — {data.years[key] ?? 0} moves">
					{new Date(Date.UTC(y, mm - 1, 1)).toLocaleDateString('en-US', { month: 'narrow', timeZone: 'UTC' })}
					{#if data.years[key]}<span class="block text-[9px] opacity-70">{data.years[key]}</span>{/if}
				</a>
			{/each}
		</div>

		<!-- Weekday head + grid -->
		<div class="grid grid-cols-7 gap-px rounded-md overflow-hidden border border-ink/[0.08] bg-ink/[0.06]">
			{#each ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as d}
				<div class="bg-paper px-2 py-1.5 stamp text-center">{d}</div>
			{/each}
			{#each Array.from({ length: cells }, (_, i) => i) as i}
				{@const iso = dayIso(i)}
				{@const items = iso ? (byDay.get(iso) ?? []) : []}
				<div class="min-h-[64px] md:min-h-[92px] bg-paper px-1.5 py-1.5 {iso === today ? 'ring-2 ring-inset ring-torch-500/60' : ''} {iso && iso < today ? 'opacity-55' : ''}">
					{#if iso}
						<div class="font-mono text-[10px] {iso === today ? 'text-torch-600 font-bold' : 'text-ash'} mb-1">{i - lead + 1}</div>
						{#each items.slice(0, 3) as it}
							<a href="/goals/{it.goalId}" class="flex items-baseline gap-1 mb-0.5 group {it.origin === 'smith' ? 'border-l-2 border-torch-500 pl-1' : ''}" title="{it.title}">
								<span class="text-[8px] leading-none shrink-0" style="color:{bandColor(it.category)}">{kindMark(it.kind)}</span>
								<span class="text-[10px] leading-tight truncate {it.done ? 'line-through text-ash' : 'text-ink'} group-hover:text-torch-600">{it.title}</span>
							</a>
						{/each}
						{#if items.length > 3}
							<div class="font-mono text-[9px] text-ash">+{items.length - 3}</div>
						{/if}
					{/if}
				</div>
			{/each}
		</div>

		<!-- Legend -->
		<div class="flex flex-wrap gap-x-5 gap-y-1.5 mt-4">
			<span class="stamp">● hammer fall</span>
			<span class="stamp">◆ quench day</span>
			<span class="stamp">○ bench move</span>
			<span class="stamp">— reading</span>
			<span class="stamp text-torch-600">smith-planned rows show a torch edge</span>
		</div>
	</section>

	<!-- Right rail — the smith's plan -->
	<aside class="space-y-6">
		<div class="plate p-5">
			<div class="datum mb-4"><span class="datum-label">THE SMITH'S 30-DAY PLAN</span></div>
			<p class="text-sm text-smoke mb-4">
				The smith reads every active workpiece and lays down the next month's moves —
				dated actions and checkpoints land on this schedule.
			</p>
			<form method="POST" action="?/plan" use:enhance>
				<button type="submit" class="btn-heat w-full">Forge the plan</button>
			</form>
			{#if form?.planned}
				<p class="stamp mt-3 text-torch-600">
					{form.planned.actions + form.planned.milestones > 0
						? `${form.planned.actions + form.planned.milestones} moves laid down — ${form.planned.source === 'smith' ? 'from the flame' : 'from the ledger'}`
						: 'the plan already stands — nothing new to lay down'}
				</p>
			{/if}
			{#if smithCount > 0}
				<p class="stamp mt-2 text-ash">{smithCount} smith-laid moves on this month</p>
			{/if}
		</div>

		<div>
			<div class="datum mb-3"><span class="datum-label">AHEAD</span></div>
			<div class="space-y-0">
				{#each upcoming as it}
					<a href="/goals/{it.goalId}" class="flex items-baseline gap-3 py-2.5 border-b border-ink/[0.06] group">
						<span class="font-mono text-[10px] text-ash w-16 shrink-0">{fmtDay(it.date, { month: 'short', day: 'numeric' })}</span>
						<span class="w-1.5 h-1.5 rounded-full shrink-0 translate-y-[-1px]" style="background:{bandColor(it.category)}"></span>
						<span class="text-sm truncate {it.done ? 'line-through text-ash' : 'text-ink'} group-hover:text-torch-600">{it.title}</span>
						{#if it.origin === 'smith'}<span class="stamp text-torch-600 text-[9px] shrink-0">smith</span>{/if}
					</a>
				{:else}
					<p class="text-sm text-smoke py-4">Nothing ahead — forge the plan.</p>
				{/each}
			</div>
		</div>
	</aside>
</div>
