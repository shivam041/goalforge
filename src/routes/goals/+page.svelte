<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';

	let searchQuery = $state('');
	let selectedFilter = $state<'all' | 'active' | 'paused' | 'completed'>('all');
	let selectedCategory = $state<string>('all');

	const goals = [
		{ id: '1', title: 'Save $10,000 Emergency Fund', description: 'Build financial security with a fully-funded emergency fund', progress: 75, status: 'active' as const, category: 'finance', dueDate: '2027-03-01', lastUpdate: '2026-11-30' },
		{ id: '2', title: 'Run Marathon', description: 'Complete first full marathon in under 4 hours', progress: 45, status: 'active' as const, category: 'health', dueDate: '2027-05-15', lastUpdate: '2026-11-29' },
		{ id: '3', title: 'Learn Spanish', description: 'Achieve conversational fluency in Spanish', progress: 30, status: 'at-risk' as const, category: 'learning', dueDate: '2027-06-30', lastUpdate: '2026-11-25' },
		{ id: '4', title: 'Launch Side Project', description: 'Build and ship a SaaS product', progress: 60, status: 'active' as const, category: 'career', dueDate: '2027-04-01', lastUpdate: '2026-11-28' },
		{ id: '5', title: 'Read 24 Books', description: 'Read 2 books per month throughout the year', progress: 20, status: 'paused' as const, category: 'learning', dueDate: '2027-12-31', lastUpdate: '2026-11-20' },
		{ id: '6', title: 'Get Fit', description: 'Reach target weight and body composition', progress: 100, status: 'completed' as const, category: 'health', dueDate: '2026-10-01', lastUpdate: '2026-10-01' },
	];

	const categories = ['all', 'health', 'finance', 'career', 'learning', 'creativity', 'relationships', 'personal'];

	const filteredGoals = $derived(
		goals.filter(goal => {
			const matchesSearch = goal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				goal.description.toLowerCase().includes(searchQuery.toLowerCase());
			const matchesFilter = selectedFilter === 'all' || goal.status === selectedFilter;
			const matchesCategory = selectedCategory === 'all' || goal.category === selectedCategory;
			return matchesSearch && matchesFilter && matchesCategory;
		})
	);

	const statusCounts = $derived({
		all: goals.length,
		active: goals.filter(g => g.status === 'active').length,
		paused: goals.filter(g => g.status === 'paused').length,
		completed: goals.filter(g => g.status === 'completed').length,
	});

	const racks = $derived([
		{ key: 'all' as const, label: 'all stock', count: statusCounts.all },
		{ key: 'active' as const, label: 'in the fire', count: statusCounts.active },
		{ key: 'paused' as const, label: 'cooling', count: statusCounts.paused },
		{ key: 'completed' as const, label: 'quenched', count: statusCounts.completed },
	]);

	const templates = [
		{ name: 'Build a savings stack', blurb: 'Automated transfers, escalating contributions toward a hard number', category: 'finance' },
		{ name: 'Train for distance', blurb: 'Progressive weekly mileage with a race-day target', category: 'health' },
		{ name: 'Learn a skill', blurb: 'Deliberate practice blocks and milestone assessments', category: 'learning' },
		{ name: 'Ship a side project', blurb: 'Scope, build, launch — a workpiece with an edge', category: 'career' },
		{ name: 'Creative practice', blurb: 'A recurring making ritual — coldest band on your temper map', category: 'creativity' },
		{ name: 'Deepen relationships', blurb: 'Scheduled time with the people who matter — measured by presence', category: 'relationships' },
	];
</script>

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">
	<header class="datum mb-10">
		<span class="datum-label"><strong>stock rack</strong> · {filteredGoals.length} of {goals.length} workpieces</span>
		<span class="ml-auto"><Button variant="heat" size="sm" href="#idea-bin">+ forge a new heat</Button></span>
	</header>

	<h1 class="display-page text-ink mb-10">
		Every bar<br /><span class="font-extralight text-smoke">on the rack.</span>
	</h1>

	<!-- Instrument strip -->
	<div class="border-y border-white/[0.08] py-5 mb-2 space-y-4">
		<div class="grid md:grid-cols-[1fr_auto] gap-4 items-center">
			<Input bind:value={searchQuery} placeholder="Search the rack — title or description" />
			<div class="flex flex-wrap gap-2">
				{#each racks as rack}
					<button
						onclick={() => (selectedFilter = rack.key)}
						class="px-3 py-1.5 rounded-md font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-150
							{selectedFilter === rack.key
							? 'bg-torch-500 text-iron-950 shadow-torch'
							: 'text-ash hover:text-ink bg-white/[0.05] hover:bg-white/[0.09]'}"
					>
						{rack.label} <span class="opacity-60">×{rack.count}</span>
					</button>
				{/each}
			</div>
		</div>
		<div class="flex flex-wrap gap-x-4 gap-y-2">
			{#each categories as category}
				<button
					onclick={() => (selectedCategory = category)}
					class="datum-label transition-colors capitalize
						{selectedCategory === category ? 'text-heat-amber' : 'hover:text-ink'}"
				>
					{category}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredGoals.length === 0}
		<div class="py-10">
			<EmptyState
				title="The rack is bare"
				message="Nothing on the rack matches that heat. Clear the filters or forge something new."
			>
				<Button variant="plate" size="sm" onclick={() => { searchQuery = ''; selectedFilter = 'all'; selectedCategory = 'all'; }}>
					Clear the search
				</Button>
			</EmptyState>
		</div>
	{:else}
		<div class="ignite mb-20">
			{#each filteredGoals as goal, i (goal.id)}
				<GoalCard {goal} index={i} />
			{/each}
		</div>
	{/if}

	<!-- The idea bin — ruled strips, not cards -->
	<section id="idea-bin">
		<div class="datum mb-3">
			<span class="datum-label"><strong>the idea bin</strong> · raw stock waiting for heat</span>
		</div>
		<p class="text-sm text-smoke mb-2 max-w-lg">Shapes other smiths have pulled from the bin. Pick one, give it a date, put it in the fire.</p>
		<div class="grid md:grid-cols-2">
			{#each templates as t, i}
				<button
					class="group relative py-6 pr-4 text-left border-b border-white/[0.08] {i % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'} transition-colors duration-300 hover:bg-white/[0.02] ignite-item"
					style="--ignite-delay: {i * 0.06}s"
				>
					<div class="flex items-baseline gap-3">
						<span class="datum-label">{String(i + 1).padStart(2, '0')}</span>
						<h3 class="font-display font-semibold text-lg text-ink group-hover:text-heat-amber transition-colors">{t.name}</h3>
						<span class="ml-auto datum-label">{t.category}</span>
					</div>
					<p class="text-sm text-smoke mt-1.5 pl-8 leading-relaxed">{t.blurb}</p>
					<span class="datum-label pl-8 mt-2 block opacity-0 group-hover:opacity-100 transition-opacity text-torch-300">→ pick this bar</span>
				</button>
			{/each}
		</div>
	</section>
</div>
