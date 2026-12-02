<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import { heatLabel, countup } from '#lib/forge/sparks.ts';

	const insights = [
		{ type: 'trend', title: 'Momentum is building', description: 'Your quench rate has climbed 40% this month', impact: 'high', category: 'overall' },
		{ type: 'pattern', title: 'Morning fire', description: 'You log 70% more strikes before 10 AM — the forge burns early', impact: 'medium', category: 'habits' },
		{ type: 'recommendation', title: 'Stock the empty rack', description: 'Creativity is the coldest band. A side project or artistic heat would temper it', impact: 'low', category: 'balance' },
		{ type: 'achievement', title: 'Two-week streak', description: 'You\'ve struck metal every day for the past 14 days', impact: 'high', category: 'habits' },
	];

	const trends = [
		{ metric: 'quench rate', value: 87, suffix: '%', change: 15 },
		{ metric: 'avg temperature', value: 65, suffix: '°', change: 8 },
		{ metric: 'heats in fire', value: 8, suffix: '', change: 2 },
		{ metric: 'forge tempo', value: 92, suffix: '', change: -3 },
	];

	const categoryPerformance = [
		{ category: 'Health', score: 92, goals: 2, completed: 1, avgProgress: 85 },
		{ category: 'Finance', score: 88, goals: 1, completed: 0, avgProgress: 75 },
		{ category: 'Career', score: 85, goals: 2, completed: 0, avgProgress: 60 },
		{ category: 'Learning', score: 65, goals: 2, completed: 0, avgProgress: 42 },
		{ category: 'Creativity', score: 45, goals: 0, completed: 0, avgProgress: 0 },
		{ category: 'Relationships', score: 78, goals: 1, completed: 0, avgProgress: 50 },
	];

	const predictions = [
		{ goal: 'Save $10,000 Emergency Fund', prediction: 'On track to quench 2 weeks early', confidence: 92, state: 'ahead' as const },
		{ goal: 'Run Marathon', prediction: 'On track for quench day', confidence: 85, state: 'steady' as const },
		{ goal: 'Learn Spanish', prediction: 'At risk of cooling — missing quench by ~3 weeks', confidence: 78, state: 'cooling' as const },
	];
</script>

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">
	<header class="datum mb-14">
		<span class="datum-label"><strong>the assay</strong> · what the smith sees</span>
	</header>

	<!-- Verdict — an editorial opening, not a grid -->
	<section class="max-w-3xl mb-16">
		<h1 class="display-hero" style="font-size: clamp(2.4rem, 5.5vw, 4.5rem)">
			<span class="text-ink">Running</span>
			<span class="text-heat-amber text-glow-heat">ahead,</span><br />
			<span class="font-extralight text-smoke">one bar going cold.</span>
		</h1>
		<p class="text-smoke mt-6 max-w-[52ch] leading-relaxed">
			The quench rate climbed 40% this month and the streak held for fourteen
			days. The only workpiece losing temperature is Spanish — give it a morning
			slot or let it cool on the rack.
		</p>
	</section>

	<!-- Readings band -->
	<section class="grid grid-cols-2 md:grid-cols-4 gap-y-6 py-6 border-y border-white/[0.08] mb-16">
		{#each trends as t, i}
			<div class="spec {i > 0 ? 'md:border-l md:border-white/[0.08] md:pl-6' : ''} ignite-item" style="--ignite-delay: {i * 0.06}s">
				<span class="datum-label">{t.metric}</span>
				<span class="spec-num"><span use:countup={t.value}>0</span>{t.suffix}</span>
				<span class="font-mono text-xs {t.change > 0 ? 'text-torch-300' : 'text-heat-ember'}">{t.change > 0 ? '▲' : '▼'} {Math.abs(t.change)} vs last</span>
			</div>
		{/each}
	</section>

	<!-- Findings — ruled ledger, not cards -->
	<section class="mb-16">
		<div class="datum mb-2">
			<span class="datum-label"><strong>01</strong> · findings</span>
		</div>
		{#each insights as insight, i}
			<div class="grid sm:grid-cols-[140px_1fr_auto] items-baseline gap-x-8 gap-y-1.5 py-6 border-b border-white/[0.08] ignite-item" style="--ignite-delay: {i * 0.06}s">
				<Badge variant={insight.impact === 'high' ? 'heat' : insight.impact === 'medium' ? 'torch' : 'cold'} size="sm">{insight.type}</Badge>
				<div>
					<h3 class="font-display font-semibold text-xl text-ink">{insight.title}</h3>
					<p class="text-sm text-smoke mt-1 leading-relaxed max-w-xl">{insight.description}</p>
				</div>
				<span class="datum-label">{insight.impact} · {insight.category}</span>
			</div>
		{/each}
	</section>

	<div class="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
		<!-- Temper map -->
		<section>
			<div class="datum mb-8">
				<span class="datum-label"><strong>02</strong> · temper map — how each band holds heat</span>
			</div>
			<div class="space-y-6">
				{#each categoryPerformance as cat}
					<div>
						<div class="flex items-baseline justify-between mb-2">
							<span class="font-display text-lg text-ink/90">{cat.category}</span>
							<span class="datum-label">{heatLabel(cat.avgProgress)} · {cat.avgProgress}° · {cat.goals} in fire</span>
						</div>
						<ProgressBar value={cat.avgProgress} size="sm" />
					</div>
				{/each}
			</div>
		</section>

		<!-- Calls -->
		<section>
			<div class="datum mb-8">
				<span class="datum-label"><strong>03</strong> · the smith calls it — where the work lands</span>
			</div>
			<div>
				{#each predictions as pred}
					<div class="py-5 border-b border-white/[0.08] pl-4 border-l-2
						{pred.state === 'ahead' ? 'border-torch-400/60' : pred.state === 'cooling' ? 'border-heat-ember/60' : 'border-quench/60'}">
						<div class="flex items-baseline gap-3">
							<h3 class="font-display font-medium text-ink">{pred.goal}</h3>
							<span class="datum-label ml-auto shrink-0">{pred.confidence}% certain</span>
						</div>
						<p class="text-sm text-smoke mt-1">{pred.prediction}</p>
						<ProgressBar value={pred.confidence} size="sm" class="mt-3 max-w-[220px]" />
					</div>
				{/each}
			</div>
		</section>
	</div>

	<!-- Weekly pour -->
	<section class="datum-block border-t border-white/[0.08] pt-10">
		<div class="datum mb-8">
			<span class="datum-label"><strong>04</strong> · this week's pour</span>
		</div>
		<div class="grid grid-cols-3 gap-4 sm:gap-10 max-w-2xl mb-6">
			{#each [
				{ label: 'heats worked', value: '6/8' },
				{ label: 'strikes landed', value: '2' },
				{ label: 'days alight', value: '7/7' },
			] as s}
				<div>
					<p class="datum-label mb-2">{s.label}</p>
					<p class="font-display font-bold text-3xl text-ink mono-num">{s.value}</p>
				</div>
			{/each}
		</div>
		<p class="text-sm text-smoke leading-relaxed max-w-xl">
			Strong week — three quarters of your stock saw the anvil and the streak
			held. The only workpiece losing temperature is Spanish; give it a morning
			slot or let it cool on the rack.
		</p>
	</section>
</div>
