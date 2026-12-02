<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import Crucible from '#lib/components/Crucible.svelte';
	import { heatLabel, countup } from '#lib/forge/sparks.ts';

	const stats = [
		{ label: 'heats in the fire', value: 8 },
		{ label: 'workpieces quenched', value: 12 },
		{ label: 'avg temperature', value: 75, suffix: '°' },
		{ label: 'strikes this week', value: 92 },
	];

	const lifeBalance = [
		{ area: 'Health', score: 85 },
		{ area: 'Finance', score: 72 },
		{ area: 'Career', score: 90 },
		{ area: 'Learning', score: 65 },
		{ area: 'Creativity', score: 45 },
		{ area: 'Relationships', score: 78 },
	];

	const activeGoals = [
		{ id: '1', title: 'Save $10,000 Emergency Fund', description: 'Build financial security with a fully-funded emergency fund', progress: 75, status: 'active' as const, category: 'finance', dueDate: '2027-03-01', lastUpdate: '2026-11-30' },
		{ id: '2', title: 'Run Marathon', description: 'Complete first full marathon in under 4 hours', progress: 45, status: 'active' as const, category: 'health', dueDate: '2027-05-15', lastUpdate: '2026-11-29' },
		{ id: '3', title: 'Learn Spanish', description: 'Achieve conversational fluency in Spanish', progress: 30, status: 'at-risk' as const, category: 'learning', dueDate: '2027-06-30', lastUpdate: '2026-11-25' },
	];

	const notes = [
		{ kind: 'struck well', text: 'Running consistency is up 40% this month — the marathon workpiece is taking shape', tone: 'torch' as const },
		{ kind: 'thin stock', text: 'No creative goal on the bench. The balance read says something artistic belongs in the fire', tone: 'straw' as const },
		{ kind: 'going cold', text: 'Spanish hasn\'t been touched in 7 days. Reheat it or take it off the rack', tone: 'heat' as const },
	];

	const heat = $derived(Math.round(activeGoals.reduce((s, g) => s + g.progress, 0) / activeGoals.length));
</script>

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">

	<!-- Masthead -->
	<header class="datum mb-14 md:mb-20">
		<span class="datum-label"><strong>the floor</strong> · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
		<span class="datum-label ml-auto hidden sm:flex items-center gap-1.5">forge · lit <span class="w-1.5 h-1.5 rounded-full bg-heat-ember animate-heat-pulse"></span></span>
	</header>

	<!-- Hero — type overlaps the kiln door -->
	<section class="relative mb-16 md:mb-24">
		<div class="plate grain rounded-full aspect-square w-[46vw] max-w-[440px] min-w-[280px] absolute right-0 top-1/2 -translate-y-[38%] p-9 sm:p-12 overflow-hidden hidden sm:flex items-center">
			<Crucible {heat} class="w-full" />
			<div class="absolute bottom-7 left-1/2 -translate-x-1/2 text-center">
				<div class="stamp">crucible</div>
				<div class="font-display font-bold text-3xl text-heat-amber text-glow-heat mono-num"><span use:countup={heat}>0</span>°</div>
			</div>
		</div>

		<div class="relative z-10 sm:w-[62%]">
			<h1 class="display-hero">
				<span class="block font-extralight text-smoke/90">Still</span>
				<span class="block text-heat-amber text-glow-heat">forging,</span>
				<span class="block font-medium text-ink">Shivam.</span>
			</h1>
			<p class="mt-6 text-smoke max-w-[34ch] text-base leading-relaxed">
				Eight heats in the fire, one going cold. The metal doesn't shape
				itself — pick a workpiece and swing.
			</p>
			<div class="mt-8 flex flex-wrap items-center gap-4">
				<Button variant="heat" href="/goals">Open the stock rack →</Button>
				<Button variant="ghost" href="/insights">Read the assay →</Button>
			</div>
		</div>

		<div class="sm:hidden plate grain rounded-full aspect-square max-w-[330px] mx-auto p-9 overflow-hidden flex items-center mt-14">
			<Crucible {heat} class="w-full" />
		</div>
	</section>

	<!-- Spec ledger -->
	<section class="grid grid-cols-2 md:grid-cols-4 gap-y-6 py-6 border-y border-white/[0.08] mb-16">
		{#each stats as s, i}
			<div class="spec {i > 0 ? 'md:border-l md:border-white/[0.08] md:pl-6' : ''} ignite-item" style="--ignite-delay: {0.05 + i * 0.06}s">
				<span class="datum-label">{s.label}</span>
				<span class="spec-num"><span use:countup={s.value}>0</span>{s.suffix ?? ''}</span>
			</div>
		{/each}
	</section>

	<!-- Bar stock + margin notes -->
	<div class="grid lg:grid-cols-[1.65fr_1fr] gap-10 lg:gap-16">
		<section>
			<div class="datum mb-2">
				<span class="datum-label"><strong>01</strong> · in the fire</span>
				<a href="/goals" class="datum-label ml-auto hover:text-ink transition-colors">all stock →</a>
			</div>
			<div class="ignite">
				{#each activeGoals as goal, i}
					<GoalCard {goal} index={i} />
				{/each}
			</div>
		</section>

		<aside class="lg:pt-2">
			<div class="datum mb-6">
				<span class="datum-label"><strong>02</strong> · smith's margin</span>
			</div>
			<div class="space-y-5">
				{#each notes as n, i}
					<div class="ignite-item pl-4 border-l-2 {n.tone === 'torch' ? 'border-torch-400/50' : n.tone === 'straw' ? 'border-heat-straw/50' : 'border-heat-ember/60'}" style="--ignite-delay: {i * 0.08}s">
						<span class="datum-label">{n.kind}</span>
						<p class="text-sm text-ink/80 leading-relaxed mt-1.5">{n.text}</p>
					</div>
				{/each}
			</div>

			<div class="datum mt-12 mb-5">
				<span class="datum-label"><strong>03</strong> · instruments</span>
			</div>
			<div class="grid grid-cols-2 gap-3">
				<Button variant="plate" size="sm" class="w-full" href="/goals#idea-bin">+ new heat</Button>
				<Button variant="plate" size="sm" class="w-full" href="/goals/1">log a strike</Button>
			</div>
			<div class="mt-6 space-y-2.5 pl-1">
				<div class="flex items-center justify-between datum-label"><span>forge</span><span class="text-heat-amber flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-heat-ember animate-heat-pulse"></span>lit</span></div>
				<div class="flex items-center justify-between datum-label"><span>anvil</span><span class="text-torch-300">ready</span></div>
				<div class="flex items-center justify-between datum-label"><span>last quench</span><span>oct 1</span></div>
				<div class="flex items-center justify-between datum-label"><span>sync</span><span>2m ago</span></div>
			</div>
		</aside>
	</div>

	<!-- Temper check — open ruled list, not a card -->
	<section class="mt-16 md:mt-24">
		<div class="datum mb-8">
			<span class="datum-label"><strong>04</strong> · temper check — balance of a life</span>
		</div>
		<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-7">
			{#each lifeBalance as area}
				<div>
					<div class="flex items-baseline justify-between mb-2">
						<span class="font-display text-lg text-ink/90">{area.area}</span>
						<span class="datum-label">{heatLabel(area.score)} · {area.score}°</span>
					</div>
					<ProgressBar value={area.score} size="sm" />
				</div>
			{/each}
		</div>
		<p class="mt-8 text-sm text-smoke max-w-md">Creativity is running cold — the only band under 50°.</p>
	</section>
</div>
