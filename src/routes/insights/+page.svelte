<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';

	const insights = [
		{
			type: 'trend',
			title: 'Momentum is Building! 🚀',
			description: 'Your goal completion rate has increased 40% this month',
			impact: 'high',
			category: 'overall'
		},
		{
			type: 'pattern',
			title: 'Morning Productivity Peak',
			description: 'You log 70% more progress when working on goals before 10 AM',
			impact: 'medium',
			category: 'habits'
		},
		{
			type: 'recommendation',
			title: 'Consider a Creative Goal',
			description: 'Your life balance shows creativity is the least active area. Try a side project or artistic pursuit.',
			impact: 'low',
			category: 'balance'
		},
		{
			type: 'achievement',
			title: 'Consistency Streak',
			description: 'You\'ve logged progress every day for the past 2 weeks',
			impact: 'high',
			category: 'habits'
		},
	];

	const trends = [
		{ metric: 'Goal Completion Rate', value: 87, change: 15, period: 'vs last month' },
		{ metric: 'Average Progress/Goal', value: 65, change: 8, period: 'vs last month' },
		{ metric: 'Active Goals', value: 8, change: 2, period: 'vs last month' },
		{ metric: 'Momentum Score', value: 92, change: -3, period: 'vs last week' },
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
		{
			goal: 'Save $10,000 Emergency Fund',
			prediction: 'On track to complete 2 weeks early',
			confidence: 92,
			variant: 'success' as const
		},
		{
			goal: 'Run Marathon',
			prediction: 'On track for target date',
			confidence: 85,
			variant: 'primary' as const
		},
		{
			goal: 'Learn Spanish',
			prediction: 'At risk of missing target by 3 weeks',
			confidence: 78,
			variant: 'warning' as const
		},
	];
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
	<!-- Header -->
	<div>
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">AI Insights</h1>
		<p class="text-lg text-gray-600 dark:text-gray-400">Personalized analysis of your progress and patterns</p>
	</div>

	<!-- Key Insights -->
	<div class="grid md:grid-cols-2 gap-6">
		{#each insights as insight}
			<Card 
				variant="glass" 
				class="border-l-4 {insight.impact === 'high' 
					? 'border-success-500' 
					: insight.impact === 'medium' 
						? 'border-primary-500' 
						: 'border-gray-400'}"
			>
				<div class="flex items-start gap-4">
					<div class="p-3 rounded-xl {insight.impact === 'high' 
						? 'bg-success-100 dark:bg-success-900/30 text-success-600' 
						: insight.impact === 'medium' 
							? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600' 
							: 'bg-gray-100 dark:bg-gray-800 text-gray-600'}">
						{#if insight.type === 'trend'}
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
							</svg>
						{:else if insight.type === 'pattern'}
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
							</svg>
						{:else if insight.type === 'recommendation'}
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
							</svg>
						{:else}
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
							</svg>
						{/if}
					</div>
					<div class="flex-1">
						<h3 class="font-semibold text-gray-900 dark:text-white mb-2">{insight.title}</h3>
						<p class="text-sm text-gray-600 dark:text-gray-400 mb-3">{insight.description}</p>
						<div class="flex items-center gap-2">
							<Badge variant={insight.impact === 'high' ? 'success' : insight.impact === 'medium' ? 'primary' : 'secondary'} size="sm">
								{insight.impact} impact
							</Badge>
							<Badge variant="secondary" size="sm">{insight.category}</Badge>
						</div>
					</div>
				</div>
			</Card>
		{/each}
	</div>

	<!-- Trend Metrics -->
	<div>
		<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Trend Analysis</h2>
		<div class="grid md:grid-cols-4 gap-4">
			{#each trends as trend}
				<Card variant="glass">
					<div>
						<p class="text-sm text-gray-600 dark:text-gray-400 mb-1">{trend.metric}</p>
						<div class="flex items-end justify-between mb-2">
							<p class="text-3xl font-bold text-gray-900 dark:text-white">{trend.value}{trend.metric.includes('Rate') || trend.metric.includes('Progress') || trend.metric.includes('Score') ? '%' : ''}</p>
							<div class="flex items-center gap-1 text-sm {trend.change > 0 ? 'text-success-600' : 'text-danger-600'}">
								{#if trend.change > 0}
									<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
									</svg>
								{:else}
									<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
									</svg>
								{/if}
								<span>{Math.abs(trend.change)}</span>
							</div>
						</div>
						<p class="text-xs text-gray-500 dark:text-gray-500">{trend.period}</p>
					</div>
				</Card>
			{/each}
		</div>
	</div>

	<!-- Category Performance -->
	<div>
		<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Category Performance</h2>
		<Card variant="glass">
			<div class="space-y-6">
				{#each categoryPerformance as cat}
					<div>
						<div class="flex items-center justify-between mb-2">
							<div class="flex items-center gap-3">
								<h3 class="font-semibold text-gray-900 dark:text-white">{cat.category}</h3>
								<Badge variant={cat.score > 80 ? 'success' : cat.score > 60 ? 'primary' : 'warning'} size="sm">
									Score: {cat.score}
								</Badge>
							</div>
							<div class="text-sm text-gray-600 dark:text-gray-400">
								{cat.goals} active • {cat.completed} completed
							</div>
						</div>
						<ProgressBar 
							value={cat.avgProgress} 
							variant={cat.avgProgress > 70 ? 'success' : cat.avgProgress > 40 ? 'primary' : 'danger'}
							showLabel={true}
						/>
					</div>
				{/each}
			</div>
		</Card>
	</div>

	<!-- AI Predictions -->
	<div>
		<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Goal Predictions</h2>
		<div class="space-y-4">
			{#each predictions as pred}
				<Card variant="glass" class="border-l-4 {pred.variant === 'success' 
					? 'border-success-500' 
					: pred.variant === 'warning' 
						? 'border-warning-500' 
						: 'border-primary-500'}">
					<div class="flex items-start justify-between gap-4">
						<div class="flex-1">
							<h3 class="font-semibold text-gray-900 dark:text-white mb-2">{pred.goal}</h3>
							<p class="text-sm text-gray-600 dark:text-gray-400 mb-3">{pred.prediction}</p>
							<div class="flex items-center gap-2">
								<span class="text-xs text-gray-500 dark:text-gray-500">Confidence:</span>
								<ProgressBar value={pred.confidence} size="sm" class="w-32" />
								<span class="text-xs font-medium text-gray-900 dark:text-white">{pred.confidence}%</span>
							</div>
						</div>
						<div class="p-3 rounded-xl {pred.variant === 'success' 
							? 'bg-success-100 dark:bg-success-900/30 text-success-600' 
							: pred.variant === 'warning' 
								? 'bg-warning-100 dark:bg-warning-900/30 text-warning-600' 
								: 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'}">
							<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
							</svg>
						</div>
					</div>
				</Card>
			{/each}
		</div>
	</div>

	<!-- Weekly Summary -->
	<Card variant="gradient" class="text-white">
		<h2 class="text-2xl font-bold mb-4">This Week's Summary</h2>
		<div class="grid md:grid-cols-3 gap-6">
			<div>
				<p class="text-white/80 mb-2">Goals Worked On</p>
				<p class="text-3xl font-bold">6/8</p>
			</div>
			<div>
				<p class="text-white/80 mb-2">Milestones Hit</p>
				<p class="text-3xl font-bold">2</p>
			</div>
			<div>
				<p class="text-white/80 mb-2">Days Active</p>
				<p class="text-3xl font-bold">7/7</p>
			</div>
		</div>
		<div class="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg">
			<p class="text-sm">
				🎉 <strong>Amazing week!</strong> You worked on 75% of your goals and maintained a perfect activity streak. Keep this momentum going!
			</p>
		</div>
	</Card>
</div>
