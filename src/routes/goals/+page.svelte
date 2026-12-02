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

<div class="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 md:py-10">
	<header class="ignite mb-8">
		<p class="stamp-torch mb-2">stock rack</p>
		<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
			<div>
				<h1 class="display-page text-ink">Every bar<br />on the rack.</h1>
				<p class="text-smoke mt-3">{filteredGoals.length} of {goals.length} workpieces · sorted by state</p>
			</div>
			<Button variant="heat">
				<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>
				Forge a new heat
			</Button>
		</div>
	</header>

	<!-- Filter band -->
	<div class="plate p-4 mb-8 space-y-4">
		<Input bind:value={searchQuery} placeholder="Search the rack — title or description" />
		<div class="flex flex-wrap gap-2">
			{#each racks as rack}
				<button
					onclick={() => (selectedFilter = rack.key)}
					class="px-3.5 py-1.5 rounded-md font-mono text-xs uppercase tracking-[0.12em] transition-all duration-150
						{selectedFilter === rack.key
						? 'bg-torch-500 text-iron-950 shadow-torch'
						: 'bg-iron-700/60 text-ash hover:text-ink hover:bg-iron-600'}"
				>
					{rack.label} <span class="opacity-70">×{rack.count}</span>
				</button>
			{/each}
		</div>
		<div class="flex flex-wrap gap-2 pt-1 border-t border-iron-700/60">
			{#each categories as category}
				<button
					onclick={() => (selectedCategory = category)}
					class="px-2.5 py-1 rounded-full stamp transition-all duration-150 capitalize
						{selectedCategory === category
						? 'bg-heat-ember/15 text-heat-amber border border-heat-ember/40'
						: 'text-ash hover:text-ink border border-iron-600/60'}"
				>
					{category}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredGoals.length === 0}
		<EmptyState
			title="The rack is bare"
			message="Nothing on the rack matches that heat. Clear the filters or forge something new."
		>
			<Button variant="plate" size="sm" onclick={() => { searchQuery = ''; selectedFilter = 'all'; selectedCategory = 'all'; }}>
				Clear the search
			</Button>
		</EmptyState>
	{:else}
		<div class="grid md:grid-cols-2 gap-4 mb-14">
			{#each filteredGoals as goal, i (goal.id)}
				<GoalCard {goal} index={i} />
			{/each}
		</div>
	{/if}

	<!-- The idea bin -->
	<section class="mt-14" id="idea-bin">
		<p class="stamp-torch mb-1">the idea bin</p>
		<h2 class="font-display font-semibold text-2xl text-ink mb-2">Raw stock waiting for heat</h2>
		<p class="text-smoke text-sm mb-6 max-w-lg">Shapes other smiths have pulled from the bin. Pick one, give it a date, put it in the fire.</p>
		<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
			{#each templates as t, i}
				<button
					class="plate grain p-5 text-left group hover:border-torch-400/40 hover:-translate-y-0.5 transition-all duration-150 ignite-item"
					style="--ignite-delay: {i * 0.07}s"
				>
					<div class="w-9 h-9 rounded plate flex items-center justify-center mb-4 text-torch-300 group-hover:text-heat-amber transition-colors">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 3.5c.5 2.5-.5 4.5-2 6.5C9.9 12.2 8 14 8 17a5.5 5.5 0 0011 0c0-1.5-.5-2.8-1-4-.3.9-1 1.5-1.5 2-.2-3-1.8-9-3-11.5z" />
						</svg>
					</div>
					<h3 class="font-display font-semibold text-ink group-hover:text-torch-200 transition-colors">{t.name}</h3>
					<p class="text-xs text-smoke mt-1.5 leading-relaxed">{t.blurb}</p>
					<p class="stamp mt-3">{t.category}</p>
				</button>
			{/each}
		</div>
	</section>
</div>
