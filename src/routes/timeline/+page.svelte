<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	interface TimelineEvent {
		id: string;
		date: string;
		type: 'goal-created' | 'milestone' | 'progress' | 'completion' | 'insight';
		title: string;
		description: string;
		goalId?: string;
		goalTitle?: string;
		category?: string;
	}

	const events: TimelineEvent[] = [
		{
			id: '1',
			date: '2027-03-01',
			type: 'milestone',
			title: 'Emergency Fund Target',
			description: 'Complete $10,000 emergency fund goal',
			goalId: '1',
			goalTitle: 'Save $10,000 Emergency Fund',
			category: 'finance'
		},
		{
			id: '2',
			date: '2026-12-15',
			type: 'milestone',
			title: 'Spanish Unit 5',
			description: 'Complete Unit 5 of Spanish course',
			goalId: '3',
			goalTitle: 'Learn Spanish',
			category: 'learning'
		},
		{
			id: '3',
			date: '2026-12-05',
			type: 'milestone',
			title: '20-Mile Long Run',
			description: 'Complete longest training run before marathon',
			goalId: '2',
			goalTitle: 'Run Marathon',
			category: 'health'
		},
		{
			id: '4',
			date: '2026-12-01',
			type: 'insight',
			title: 'Life Balance Review',
			description: 'Monthly AI analysis suggests adding a creativity goal',
			category: 'personal'
		},
		{
			id: '5',
			date: '2026-11-30',
			type: 'progress',
			title: 'Savings Milestone',
			description: 'Reached 75% of emergency fund goal',
			goalId: '1',
			goalTitle: 'Save $10,000 Emergency Fund',
			category: 'finance'
		},
		{
			id: '6',
			date: '2026-11-25',
			type: 'progress',
			title: 'Marathon Training',
			description: 'Completed week 12 of marathon training plan',
			goalId: '2',
			goalTitle: 'Run Marathon',
			category: 'health'
		},
		{
			id: '7',
			date: '2026-10-01',
			type: 'completion',
			title: 'Get Fit Goal Completed! 🎉',
			description: 'Successfully reached target weight and body composition',
			goalId: '6',
			goalTitle: 'Get Fit',
			category: 'health'
		},
		{
			id: '8',
			date: '2026-09-15',
			type: 'milestone',
			title: 'Side Project Launch',
			description: 'Beta launch of SaaS product',
			goalId: '4',
			goalTitle: 'Launch Side Project',
			category: 'career'
		},
		{
			id: '9',
			date: '2026-08-01',
			type: 'milestone',
			title: 'First Savings Milestone',
			description: 'Saved first $2,500',
			goalId: '1',
			goalTitle: 'Save $10,000 Emergency Fund',
			category: 'finance'
		},
		{
			id: '10',
			date: '2026-06-01',
			type: 'goal-created',
			title: 'Emergency Fund Goal Created',
			description: 'Started journey to financial security',
			goalId: '1',
			goalTitle: 'Save $10,000 Emergency Fund',
			category: 'finance'
		},
	];

	const categoryColors: Record<string, string> = {
		health: 'text-success-600 bg-success-100 dark:bg-success-900/30',
		finance: 'text-primary-600 bg-primary-100 dark:bg-primary-900/30',
		career: 'text-accent-600 bg-accent-100 dark:bg-accent-900/30',
		learning: 'text-warning-600 bg-warning-100 dark:bg-warning-900/30',
		creativity: 'text-pink-600 bg-pink-100 dark:bg-pink-900/30',
		personal: 'text-gray-600 bg-gray-100 dark:bg-gray-800'
	};

	const typeIcons: Record<TimelineEvent['type'], string> = {
		'goal-created': 'M12 4v16m8-8H4',
		'milestone': 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
		'progress': 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
		'completion': 'M5 13l4 4L19 7',
		'insight': 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
	};

	let selectedCategory = $state<string>('all');
	const categories = ['all', 'health', 'finance', 'career', 'learning', 'creativity', 'personal'];

	const filteredEvents = $derived(
		selectedCategory === 'all' 
			? events 
			: events.filter(e => e.category === selectedCategory)
	);

	const now = new Date();
	const pastEvents = $derived(filteredEvents.filter(e => new Date(e.date) <= now));
	const futureEvents = $derived(filteredEvents.filter(e => new Date(e.date) > now));

	function formatDate(dateStr: string) {
		const date = new Date(dateStr);
		return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	}

	function getRelativeTime(dateStr: string) {
		const date = new Date(dateStr);
		const now = new Date();
		const diff = date.getTime() - now.getTime();
		const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
		
		if (days === 0) return 'Today';
		if (days === 1) return 'Tomorrow';
		if (days === -1) return 'Yesterday';
		if (days < 0) return `${Math.abs(days)} days ago`;
		if (days < 7) return `In ${days} days`;
		if (days < 30) return `In ${Math.ceil(days / 7)} weeks`;
		return `In ${Math.ceil(days / 30)} months`;
	}
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
	<!-- Header -->
	<div>
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">Your Timeline</h1>
		<p class="text-lg text-gray-600 dark:text-gray-400">Your journey visualized across past, present, and future</p>
	</div>

	<!-- Category Filters -->
	<Card variant="glass" class="!p-4">
		<div class="flex flex-wrap gap-2">
			{#each categories as category}
				<button
					onclick={() => selectedCategory = category}
					class="px-4 py-2 rounded-full text-sm font-medium transition-all capitalize {selectedCategory === category
						? 'gradient-primary text-white shadow-lg shadow-primary-500/30'
						: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
					}"
				>
					{category}
				</button>
			{/each}
		</div>
	</Card>

	<!-- Timeline Visualization -->
	<div class="relative">
		<!-- Center Line -->
		<div class="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-gray-300 via-primary-500 to-gray-300 dark:from-gray-700 dark:via-primary-500 dark:to-gray-700 h-full rounded-full"></div>

		<!-- Present Marker -->
		<div class="relative z-20 flex items-center justify-center mb-12">
			<div class="glass-strong px-6 py-3 rounded-full shadow-xl border-4 border-primary-500">
				<div class="flex items-center gap-2">
					<div class="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
					<span class="font-semibold text-gray-900 dark:text-white">Present</span>
					<div class="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
				</div>
			</div>
		</div>

		<!-- Future Events -->
		{#if futureEvents.length > 0}
			<div class="mb-12">
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Future</h2>
				<div class="space-y-8">
					{#each futureEvents as event, index}
						<div class="relative animate-slide-up" style="animation-delay: {index * 100}ms">
							<div class="flex items-center gap-8 {index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}">
								<!-- Date -->
								<div class="flex-1 {index % 2 === 0 ? 'text-right' : 'text-left'}">
									<div class="inline-block glass rounded-lg px-4 py-2">
										<p class="text-sm font-semibold text-gray-900 dark:text-white">{formatDate(event.date)}</p>
										<p class="text-xs text-gray-600 dark:text-gray-400">{getRelativeTime(event.date)}</p>
									</div>
								</div>

								<!-- Center Dot -->
								<div class="relative z-10 w-6 h-6 rounded-full bg-primary-500 border-4 border-white dark:border-gray-900 shadow-lg flex-shrink-0">
									<div class="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-30"></div>
								</div>

								<!-- Event Card -->
								<div class="flex-1">
									<Card variant="glass" hoverable={true} class="transform hover:scale-105">
										<div class="flex items-start gap-3">
											<div class="p-2 rounded-lg {event.category ? categoryColors[event.category] : categoryColors.personal}">
												<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={typeIcons[event.type]} />
												</svg>
											</div>
											<div class="flex-1 min-w-0">
												<h3 class="font-semibold text-gray-900 dark:text-white mb-1">{event.title}</h3>
												<p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{event.description}</p>
												{#if event.goalTitle}
													<Badge variant="primary" size="sm">{event.goalTitle}</Badge>
												{/if}
											</div>
										</div>
									</Card>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Past Events -->
		{#if pastEvents.length > 0}
			<div>
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Past</h2>
				<div class="space-y-8">
					{#each pastEvents as event, index}
						<div class="relative animate-slide-up" style="animation-delay: {index * 100}ms">
							<div class="flex items-center gap-8 {index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}">
								<!-- Date -->
								<div class="flex-1 {index % 2 === 0 ? 'text-right' : 'text-left'}">
									<div class="inline-block glass rounded-lg px-4 py-2 opacity-70">
										<p class="text-sm font-semibold text-gray-900 dark:text-white">{formatDate(event.date)}</p>
										<p class="text-xs text-gray-600 dark:text-gray-400">{getRelativeTime(event.date)}</p>
									</div>
								</div>

								<!-- Center Dot -->
								<div class="relative z-10 w-6 h-6 rounded-full {event.type === 'completion' ? 'bg-success-500' : 'bg-gray-400 dark:bg-gray-600'} border-4 border-white dark:border-gray-900 shadow-lg flex-shrink-0">
									{#if event.type === 'completion'}
										<svg class="w-4 h-4 text-white absolute inset-0 m-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
										</svg>
									{/if}
								</div>

								<!-- Event Card -->
								<div class="flex-1">
									<Card variant="flat" hoverable={true} class="opacity-90 hover:opacity-100">
										<div class="flex items-start gap-3">
											<div class="p-2 rounded-lg {event.category ? categoryColors[event.category] : categoryColors.personal}">
												<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={typeIcons[event.type]} />
												</svg>
											</div>
											<div class="flex-1 min-w-0">
												<h3 class="font-semibold text-gray-900 dark:text-white mb-1">{event.title}</h3>
												<p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{event.description}</p>
												{#if event.goalTitle}
													<Badge variant="secondary" size="sm">{event.goalTitle}</Badge>
												{/if}
											</div>
										</div>
									</Card>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>

	<!-- Stats Summary -->
	<div class="grid md:grid-cols-4 gap-4 mt-12">
		<Card variant="glass">
			<div class="text-center">
				<p class="text-3xl font-bold text-gray-900 dark:text-white">{pastEvents.length}</p>
				<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Events Completed</p>
			</div>
		</Card>
		<Card variant="glass">
			<div class="text-center">
				<p class="text-3xl font-bold text-gray-900 dark:text-white">{futureEvents.length}</p>
				<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Upcoming Events</p>
			</div>
		</Card>
		<Card variant="glass">
			<div class="text-center">
				<p class="text-3xl font-bold text-gray-900 dark:text-white">{pastEvents.filter(e => e.type === 'completion').length}</p>
				<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Goals Completed</p>
			</div>
		</Card>
		<Card variant="glass">
			<div class="text-center">
				<p class="text-3xl font-bold text-gray-900 dark:text-white">{pastEvents.filter(e => e.type === 'milestone').length}</p>
				<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Milestones Hit</p>
			</div>
		</Card>
	</div>
</div>
