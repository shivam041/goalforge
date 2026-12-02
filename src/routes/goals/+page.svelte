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

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
	<!-- Header -->
	<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
		<div>
			<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">Your Goals</h1>
			<p class="text-gray-600 dark:text-gray-400">Track and manage all your life goals</p>
		</div>
		<Button variant="primary">
			<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
			</svg>
			New Goal
		</Button>
	</div>

	<!-- Filters -->
	<Card variant="glass" class="!p-4">
		<div class="space-y-4">
			<!-- Search -->
			<div class="relative">
				<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
					<svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
					</svg>
				</div>
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="Search goals..."
					class="input pl-10"
				/>
			</div>

			<!-- Status Filters -->
			<div class="flex flex-wrap gap-2">
				<button
					onclick={() => selectedFilter = 'all'}
					class="px-4 py-2 rounded-lg text-sm font-medium transition-all {selectedFilter === 'all'
						? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
						: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
					}"
				>
					All ({statusCounts.all})
				</button>
				<button
					onclick={() => selectedFilter = 'active'}
					class="px-4 py-2 rounded-lg text-sm font-medium transition-all {selectedFilter === 'active'
						? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
						: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
					}"
				>
					Active ({statusCounts.active})
				</button>
				<button
					onclick={() => selectedFilter = 'paused'}
					class="px-4 py-2 rounded-lg text-sm font-medium transition-all {selectedFilter === 'paused'
						? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
						: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
					}"
				>
					Paused ({statusCounts.paused})
				</button>
				<button
					onclick={() => selectedFilter = 'completed'}
					class="px-4 py-2 rounded-lg text-sm font-medium transition-all {selectedFilter === 'completed'
						? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
						: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
					}"
				>
					Completed ({statusCounts.completed})
				</button>
			</div>

			<!-- Category Filters -->
			<div class="flex flex-wrap gap-2">
				{#each categories as category}
					<button
						onclick={() => selectedCategory = category}
						class="px-3 py-1.5 rounded-full text-xs font-medium transition-all capitalize {selectedCategory === category
							? 'bg-accent-600 text-white'
							: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
						}"
					>
						{category}
					</button>
				{/each}
			</div>
		</div>
	</Card>

	<!-- Goals Grid -->
	{#if filteredGoals.length === 0}
		<Card variant="flat" class="text-center py-12">
			<svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
			</svg>
			<p class="text-gray-600 dark:text-gray-400 mb-4">No goals found matching your filters</p>
			<Button variant="primary" size="sm">Create Your First Goal</Button>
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

	<!-- Goal Templates -->
	<div class="mt-12">
		<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Goal Templates</h2>
		<p class="text-gray-600 dark:text-gray-400 mb-6">Get started quickly with pre-built goal templates</p>
		
		<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
			{#each [
				{ name: 'Save Money', icon: '💰', category: 'finance' },
				{ name: 'Get Fit', icon: '💪', category: 'health' },
				{ name: 'Learn Skill', icon: '📚', category: 'learning' },
				{ name: 'Side Project', icon: '🚀', category: 'career' },
			] as template}
				<Card variant="flat" hoverable={true} class="text-center cursor-pointer">
					<div class="text-4xl mb-2">{template.icon}</div>
					<h3 class="font-semibold text-gray-900 dark:text-white mb-1">{template.name}</h3>
					<Badge variant="secondary" size="sm">{template.category}</Badge>
				</Card>
			{/each}
		</div>
	</div>
</div>
