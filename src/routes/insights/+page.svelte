<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import { heatLabel, countup } from '#lib/forge/sparks.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">
	<header class="datum mb-14">
		<span class="datum-label"><strong>the assay</strong> · what the smith sees</span>
	</header>

	<!-- Verdict — an editorial opening, not a grid -->
	<section class="max-w-3xl mb-16">
		<h1 class="display-hero" style="font-size: clamp(2.4rem, 5.5vw, 4.5rem)">
			<span class="text-ink">{data.verdict.lead}</span>
			<span class="text-heat-amber text-glow-heat">{data.verdict.glow}</span><br />
			<span class="font-extralight text-smoke">{data.verdict.tail}</span>
		</h1>
		<p class="text-smoke mt-6 max-w-[52ch] leading-relaxed">
			{data.verdict.body}
		</p>
	</section>

	<!-- Readings band -->
	<section class="grid grid-cols-2 md:grid-cols-4 gap-y-6 py-6 border-y border-white/[0.08] mb-16">
		{#each data.trends as t, i}
			<div class="spec {i > 0 ? 'md:border-l md:border-white/[0.08] md:pl-6' : ''} ignite-item" style="--ignite-delay: {i * 0.06}s">
				<span class="datum-label">{t.metric}</span>
				<span class="spec-num"><span use:countup={t.value}>0</span>{t.suffix}</span>
				{#if t.delta !== null}
					<span class="font-mono text-xs {t.delta > 0 ? 'text-torch-300' : t.delta < 0 ? 'text-heat-ember' : 'text-ash'}">{t.delta > 0 ? '▲' : t.delta < 0 ? '▼' : '—'} {Math.abs(t.delta)} vs last</span>
				{/if}
			</div>
		{/each}
	</section>

	<!-- Findings — ruled ledger, not cards -->
	<section class="mb-16">
		<div class="datum mb-2">
			<span class="datum-label"><strong>01</strong> · findings</span>
		</div>
		{#each data.findings as insight, i}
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
				{#each data.categories as cat}
					<div>
						<div class="flex items-baseline justify-between mb-2">
							<span class="font-display text-lg text-ink/90 capitalize">{cat.area}</span>
							<span class="datum-label">{cat.goals === 0 ? 'empty band' : `${heatLabel(cat.score)} · ${cat.score}°`} · {cat.goals} in fire</span>
						</div>
						<ProgressBar value={cat.score} size="sm" />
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
				{#each data.predictions as pred}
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
				{ label: 'heats worked', value: `${data.pour.worked}/${data.pour.totalLive}` },
				{ label: 'strikes landed', value: String(data.pour.strikes) },
				{ label: 'days alight', value: `${data.pour.daysAlight}/7` },
			] as s}
				<div>
					<p class="datum-label mb-2">{s.label}</p>
					<p class="font-display font-bold text-3xl text-ink mono-num">{s.value}</p>
				</div>
			{/each}
		</div>
		<p class="text-sm text-smoke leading-relaxed max-w-xl">
			{data.pour.worked} of {data.pour.totalLive} live workpieces saw the anvil this week,
			{data.pour.strikes} stamp{data.pour.strikes === 1 ? '' : 's'} on the ledger across
			{data.pour.daysAlight} day{data.pour.daysAlight === 1 ? '' : 's'} alight.
		</p>
	</section>
</div>
