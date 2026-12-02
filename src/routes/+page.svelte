<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import Crucible from '#lib/components/Crucible.svelte';
	import { heatLabel } from '#lib/forge/sparks.ts';

	const stats = [
		{ label: 'heats in the fire', value: '8', note: '+2 this month' },
		{ label: 'workpieces quenched', value: '12', note: '+4 finished' },
		{ label: 'avg temperature', value: '75%', note: 'holding' },
		{ label: 'strikes this week', value: '92', note: '-3 vs last' },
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
		{
			id: '1',
			title: 'Save $10,000 Emergency Fund',
			description: 'Build financial security with a fully-funded emergency fund',
			progress: 75,
			status: 'active' as const,
			category: 'finance',
			dueDate: '2027-03-01',
			lastUpdate: '2026-11-30'
		},
		{
			id: '2',
			title: 'Run Marathon',
			description: 'Complete first full marathon in under 4 hours',
			progress: 45,
			status: 'active' as const,
			category: 'health',
			dueDate: '2027-05-15',
			lastUpdate: '2026-11-29'
		},
		{
			id: '3',
			title: 'Learn Spanish',
			description: 'Achieve conversational fluency in Spanish',
			progress: 30,
			status: 'at-risk' as const,
			category: 'learning',
			dueDate: '2027-06-30',
			lastUpdate: '2026-11-25'
		},
	];

	const notes = [
		{ kind: 'struck well', text: 'Running consistency is up 40% this month — the marathon workpiece is taking shape', tone: 'torch' as const },
		{ kind: 'thin stock', text: 'No creative goal on the bench. The balance read says something artistic belongs in the fire', tone: 'straw' as const },
		{ kind: 'going cold', text: 'Spanish hasn\'t been touched in 7 days. Reheat it or take it off the rack', tone: 'heat' as const },
	];

	const heat = $derived(Math.round(activeGoals.reduce((s, g) => s + g.progress, 0) / activeGoals.length));
</script>

<div class="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 md:py-10">
	<!-- HERO: the hearth -->
	<section class="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center mb-12">
		<div class="ignite">
			<p class="stamp-torch mb-4">the floor · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
			<h1 class="display-hero text-ink">
				Still<br /><span class="text-heat-amber text-glow-heat">forging,</span><br />Shivam.
			</h1>
			<p class="mt-5 text-smoke max-w-md text-base leading-relaxed">
				Eight heats in the fire, one going cold. The metal doesn't shape itself —
				pick a workpiece and swing.
			</p>
			<div class="mt-7 flex flex-wrap gap-3">
				<Button variant="heat" href="/goals">
					Open the stock rack
					<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4-4 4M3 12h18" /></svg>
				</Button>
				<Button variant="ghost" href="/insights">Read the assay →</Button>
			</div>
		</div>

		<div class="relative">
			<div class="plate grain rounded-full aspect-square max-w-[380px] mx-auto p-10 sm:p-12 overflow-hidden flex items-center">
				<Crucible {heat} class="w-full" />
				<div class="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
					<div class="stamp">crucible temp</div>
					<div class="font-display font-bold text-3xl text-heat-amber text-glow-heat mono-num">{heat}°</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Stats band -->
	<section class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10 ignite">
		{#each stats as s, i}
			<div class="plate plate-rivets p-4 ignite-item" style="--ignite-delay: {0.1 + i * 0.07}s">
				<p class="stamp mb-2">{s.label}</p>
				<div class="flex items-end justify-between gap-2">
					<span class="font-display font-bold text-3xl text-ink mono-num">{s.value}</span>
					<span class="stamp text-ash">{s.note}</span>
				</div>
			</div>
		{/each}
	</section>

	<div class="grid lg:grid-cols-3 gap-6">
		<!-- Active heats -->
		<div class="lg:col-span-2 space-y-4">
			<div class="flex items-end justify-between mb-1">
				<div>
					<p class="stamp-torch mb-1">in the fire</p>
					<h2 class="display-page text-ink">Active heats</h2>
				</div>
				<Button variant="plate" size="sm" href="/goals">all stock →</Button>
			</div>

			{#each activeGoals as goal, i}
				<GoalCard {goal} index={i} />
			{/each}

			<!-- Smith's notes -->
			<Card variant="inset" padding="none" class="mt-6">
				<div class="px-5 py-3 border-b border-iron-700 flex items-center justify-between">
					<span class="stamp-torch">smith's notes</span>
					<span class="stamp">3 entries</span>
				</div>
				<div class="divide-y divide-iron-700/60">
					{#each notes as n}
						<div class="px-5 py-4 flex items-start gap-4">
							<Badge variant={n.tone} size="sm">{n.kind}</Badge>
							<p class="text-sm text-ink/90 leading-relaxed flex-1">{n.text}</p>
						</div>
					{/each}
				</div>
			</Card>
		</div>

		<!-- Balance + actions -->
		<div class="space-y-6">
			<Card variant="plate" rivets>
				<p class="stamp-torch mb-1">temper check</p>
				<h3 class="font-display font-semibold text-xl text-ink mb-5">Balance of a life</h3>
				<div class="space-y-4">
					{#each lifeBalance as area}
						<div>
							<div class="flex items-center justify-between mb-1.5">
								<span class="text-sm text-ink/80">{area.area}</span>
								<span class="stamp">{heatLabel(area.score)} · {area.score}</span>
							</div>
							<ProgressBar value={area.score} size="sm" />
						</div>
					{/each}
				</div>
				<p class="mt-5 text-xs text-smoke leading-relaxed">
					Creativity is running cold — it's the only band under 50°.
				</p>
			</Card>

			<Card variant="plate" padding="sm">
				<div class="grid grid-cols-2 gap-2">
					<Button variant="plate" size="sm" class="w-full" href="/goals#idea-bin">+ new heat</Button>
					<Button variant="plate" size="sm" class="w-full" href="/goals/1">log a strike</Button>
				</div>
			</Card>

			<Card variant="inset" padding="sm">
				<div class="space-y-2.5">
					<div class="flex items-center justify-between stamp">
						<span>forge</span>
						<span class="text-heat-amber flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-heat-ember animate-heat-pulse"></span>lit</span>
					</div>
					<div class="flex items-center justify-between stamp">
						<span>anvil</span>
						<span class="text-torch-300">ready</span>
					</div>
					<div class="flex items-center justify-between stamp">
						<span>last quench</span>
						<span class="text-smoke">oct 1</span>
					</div>
					<div class="flex items-center justify-between stamp">
						<span>sync</span>
						<span class="text-smoke">2m ago</span>
					</div>
				</div>
			</Card>
		</div>
	</div>
</div>
