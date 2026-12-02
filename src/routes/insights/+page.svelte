<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import { heatLabel } from '#lib/forge/sparks.ts';

	const insights = [
		{ type: 'trend', title: 'Momentum is building', description: 'Your quench rate has climbed 40% this month', impact: 'high', category: 'overall' },
		{ type: 'pattern', title: 'Morning fire', description: 'You log 70% more strikes before 10 AM — the forge burns early', impact: 'medium', category: 'habits' },
		{ type: 'recommendation', title: 'Stock the empty rack', description: 'Creativity is the coldest band. A side project or artistic heat would temper it', impact: 'low', category: 'balance' },
		{ type: 'achievement', title: 'Two-week streak', description: 'You\'ve struck metal every day for the past 14 days', impact: 'high', category: 'habits' },
	];

	const trends = [
		{ metric: 'quench rate', value: '87%', change: 15, period: 'vs last month' },
		{ metric: 'avg temperature', value: '65°', change: 8, period: 'vs last month' },
		{ metric: 'heats in fire', value: '8', change: 2, period: 'vs last month' },
		{ metric: 'forge tempo', value: '92', change: -3, period: 'vs last week' },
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

<div class="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 md:py-10">
	<header class="ignite mb-10">
		<p class="stamp-torch mb-2">the assay</p>
		<h1 class="display-page text-ink">Reading<br />the metal.</h1>
		<p class="text-smoke mt-3 max-w-lg">What the smith sees when he reads your heats — patterns, drift, and where the work will land.</p>
	</header>

	<!-- Findings -->
	<div class="grid md:grid-cols-2 gap-4 mb-12">
		{#each insights as insight, i}
			<div class="plate p-5 ignite-item" style="--ignite-delay: {i * 0.07}s">
				<div class="flex items-start justify-between gap-3 mb-3">
					<Badge variant={insight.impact === 'high' ? 'heat' : insight.impact === 'medium' ? 'torch' : 'cold'} size="sm">
						{insight.type}
					</Badge>
					<span class="stamp">{insight.impact} impact · {insight.category}</span>
				</div>
				<h3 class="font-display font-semibold text-lg text-ink">{insight.title}</h3>
				<p class="text-sm text-smoke mt-1.5 leading-relaxed">{insight.description}</p>
			</div>
		{/each}
	</div>

	<!-- Tempo readings -->
	<section class="mb-12">
		<p class="stamp-torch mb-1">readings</p>
		<h2 class="font-display font-semibold text-2xl text-ink mb-5">Forge tempo</h2>
		<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
			{#each trends as trend}
				<div class="plate plate-rivets p-4">
					<p class="stamp mb-2">{trend.metric}</p>
					<div class="flex items-end justify-between gap-2">
						<span class="font-display font-bold text-3xl text-ink mono-num">{trend.value}</span>
						<span class="font-mono text-xs {trend.change > 0 ? 'text-torch-300' : 'text-heat-ember'}">
							{trend.change > 0 ? '▲' : '▼'}{Math.abs(trend.change)}
						</span>
					</div>
					<p class="stamp mt-1.5">{trend.period}</p>
				</div>
			{/each}
		</div>
	</section>

	<div class="grid lg:grid-cols-2 gap-6 mb-12">
		<!-- Category temper -->
		<Card variant="plate" rivets>
			<p class="stamp-torch mb-1">temper map</p>
			<h2 class="font-display font-semibold text-2xl text-ink mb-6">How each band holds heat</h2>
			<div class="space-y-5">
				{#each categoryPerformance as cat}
					<div>
						<div class="flex items-center justify-between mb-1.5">
							<span class="text-sm text-ink/85">{cat.category}</span>
							<span class="stamp">{heatLabel(cat.avgProgress)} · {cat.avgProgress}° · {cat.goals} in fire</span>
						</div>
						<ProgressBar value={cat.avgProgress} size="sm" />
					</div>
				{/each}
			</div>
		</Card>

		<!-- Predictions -->
		<Card variant="plate" rivets>
			<p class="stamp-torch mb-1">the smith calls it</p>
			<h2 class="font-display font-semibold text-2xl text-ink mb-6">Where the work lands</h2>
			<div class="space-y-4">
				{#each predictions as pred}
					<div class="p-4 rounded-md bg-iron-800/40 border-l-2
						{pred.state === 'ahead' ? 'border-torch-400' : pred.state === 'cooling' ? 'border-heat-ember' : 'border-quench'}">
						<h3 class="font-display font-medium text-ink text-sm">{pred.goal}</h3>
						<p class="text-xs text-smoke mt-1">{pred.prediction}</p>
						<div class="flex items-center gap-2 mt-3">
							<span class="stamp">certainty</span>
							<ProgressBar value={pred.confidence} size="sm" class="flex-1" />
							<span class="font-mono text-xs text-ink">{pred.confidence}%</span>
						</div>
					</div>
				{/each}
			</div>
		</Card>
	</div>

	<!-- Weekly pour -->
	<div class="plate grain relative overflow-hidden p-6 md:p-8">
		<div class="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-heat-whitehot to-heat-ember shadow-heat"></div>
		<div class="pl-3">
			<p class="stamp-torch mb-1">this week's pour</p>
			<h2 class="font-display font-semibold text-2xl text-ink mb-6">A full seven days in the fire</h2>
			<div class="grid grid-cols-3 gap-4 md:gap-8 mb-6">
				{#each [
					{ label: 'heats worked', value: '6/8' },
					{ label: 'strikes landed', value: '2' },
					{ label: 'days alight', value: '7/7' },
				] as s}
					<div>
						<p class="stamp mb-1.5">{s.label}</p>
						<p class="font-display font-bold text-2xl md:text-3xl text-ink mono-num">{s.value}</p>
					</div>
				{/each}
			</div>
			<p class="text-sm text-smoke leading-relaxed max-w-xl">
				Strong week — three quarters of your stock saw the anvil and the streak held. The only
				workpiece losing temperature is Spanish; give it a morning slot or let it cool on the rack.
			</p>
		</div>
	</div>
</div>
