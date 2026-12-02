<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let searchQuery = $state('');
	let selectedFilter = $state<'all' | 'active' | 'paused' | 'completed'>('all');
	let selectedCategory = $state<string>('all');

	const goals = [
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
		{
			id: '4',
			title: 'Launch Side Project',
			description: 'Build and ship a SaaS product',
			progress: 60,
			status: 'active' as const,
			category: 'career',
			dueDate: '2027-04-01',
			lastUpdate: '2026-11-28'
		},
		{
			id: '5',
			title: 'Read 24 Books',
			description: 'Read 2 books per month throughout the year',
			progress: 20,
			status: 'paused' as const,
			category: 'learning',
			dueDate: '2027-12-31',
			lastUpdate: '2026-11-20'
		},
		{
			id: '6',
			title: 'Get Fit',
			description: 'Reach target weight and body composition',
			progress: 100,
			status: 'completed' as const,
			category: 'health',
			dueDate: '2026-10-01',
			lastUpdate: '2026-10-01'
		},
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
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 page-transition">
	<div class="terminal-header">
		<div class="terminal-dot bg-danger-500"></div>
		<div class="terminal-dot bg-warning-500"></div>
		<div class="terminal-dot bg-success-500"></div>
		<span class="ml-2">goals.list</span>
		<span class="ml-auto text-neon-400">$ ls -la ~/goals/</span>
	</div>

	<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
		<div>
			<h1 class="text-4xl font-bold text-gray-100 mb-2 font-mono">> goals.query()</h1>
			<p class="text-gray-400 font-mono text-sm">Found {filteredGoals.length} items • Updated 2m ago</p>
		</div>
		<Button variant="primary">
			<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
			</svg>
			<span class="font-mono">create --new</span>
		</Button>
	</div>

	<Card variant="terminal" class="!p-4">
		<div class="space-y-4">
			<div class="relative">
				<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
					<svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
					</svg>
				</div>
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="grep -i 'query' goals/"
					class="input pl-10 font-mono text-sm"
				/>
			</div>

			<div class="flex flex-wrap gap-2">
				{#each [
					{ key: 'all', label: 'all', count: statusCounts.all },
					{ key: 'active', label: 'active', count: statusCounts.active },
					{ key: 'paused', label: 'paused', count: statusCounts.paused },
					{ key: 'completed', label: 'done', count: statusCounts.completed }
				] as filter}
					<button
						onclick={() => selectedFilter = filter.key as typeof selectedFilter}
						class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all {selectedFilter === filter.key
							? 'bg-neon-400 text-dark-bg-primary shadow-lg'
							: 'bg-dark-bg-tertiary text-gray-400 hover:text-gray-100 hover:bg-dark-bg-elevated border border-gray-800'
						}"
					>
						--{filter.label} ({filter.count})
					</button>
				{/each}
			</div>

			<div class="flex flex-wrap gap-2">
				{#each categories as category}
					<button
						onclick={() => selectedCategory = category}
						class="px-2.5 py-1 rounded-full text-xs font-mono transition-all capitalize {selectedCategory === category
							? 'bg-neon-400/20 text-neon-400 border border-neon-400/50'
							: 'bg-dark-bg-tertiary text-gray-500 hover:text-gray-300 border border-gray-800'
						}"
					>
						.{category}
					</button>
				{/each}
			</div>
		</div>
	</Card>

	{#if filteredGoals.length === 0}
		<Card variant="elevated" class="text-center py-12">
			<div class="code-block inline-block mb-4">
				<pre class="text-xs">Error: No matching records found
Query returned 0 results
Try adjusting filters or search terms</pre>
			</div>
			<p class="text-gray-400 mb-4 font-mono text-sm">$ cat goals.db | grep "{searchQuery || selectedFilter}"</p>
			<Button variant="primary" size="sm">
				<span class="font-mono">touch new_goal.gf</span>
			</Button>
		</Card>
	{:else}
		<div class="grid md:grid-cols-2 gap-6">
			{#each filteredGoals as goal (goal.id)}
				<div class="animate-slide-up">
					<GoalCard {goal} onclick={() => window.location.href = `/goals/${goal.id}`} />
				</div>
			{/each}
		</div>
	{/if}

	<div class="mt-12">
		<div class="terminal-header mb-4">
			<span class="text-neon-400">$ ls templates/</span>
		</div>
		
		<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
			{#each [
				{ name: 'save.money', icon: '💰', category: 'finance' },
				{ name: 'get.fit', icon: '💪', category: 'health' },
				{ name: 'learn.skill', icon: '📚', category: 'learning' },
				{ name: 'side.project', icon: '🚀', category: 'career' },
			] as template}
				<Card variant="terminal" hoverable={true} class="text-center cursor-pointer group">
					<div class="text-4xl mb-3 group-hover:scale-110 transition-transform">{template.icon}</div>
					<h3 class="font-mono text-sm text-gray-100 mb-2">{template.name}</h3>
					<Badge variant="secondary" size="sm">
						.{template.category}
					</Badge>
				</Card>
			{/each}
		</div>
	</div>
</div>
