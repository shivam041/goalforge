<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';

	// Mock data
	const stats = [
		{ label: 'Active Goals', value: '8', change: '+2', trend: 'up' },
		{ label: 'Completed', value: '12', change: '+4', trend: 'up' },
		{ label: 'On Track', value: '75%', change: '+5%', trend: 'up' },
		{ label: 'Momentum', value: '92', change: '-3', trend: 'down' },
	];

	const lifeBalance = [
		{ area: 'Health', score: 85, color: 'text-success-600' },
		{ area: 'Finance', score: 72, color: 'text-primary-600' },
		{ area: 'Career', score: 90, color: 'text-accent-600' },
		{ area: 'Learning', score: 65, color: 'text-warning-600' },
		{ area: 'Creativity', score: 45, color: 'text-danger-600' },
		{ area: 'Relationships', score: 78, color: 'text-pink-600' },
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

	const upcomingMilestones = [
		{ title: 'Marathon training: 20-mile long run', date: '2026-12-05', goal: 'Run Marathon' },
		{ title: 'Reach $7,500 savings', date: '2026-12-10', goal: 'Emergency Fund' },
		{ title: 'Spanish: Complete Unit 5', date: '2026-12-15', goal: 'Learn Spanish' },
	];

	const recommendations = [
		{
			type: 'insight',
			title: 'You\'re crushing your fitness goals! 🎉',
			message: 'Your running consistency is up 40% this month. Keep it up!',
			variant: 'success' as const
		},
		{
			type: 'suggestion',
			title: 'Consider adding a creativity goal',
			message: 'Your life balance shows creativity could use attention. How about a side project?',
			variant: 'primary' as const
		},
		{
			type: 'warning',
			title: 'Spanish learning is falling behind',
			message: 'You haven\'t practiced in 7 days. Want to adjust your schedule?',
			variant: 'warning' as const
		},
	];

	function getMaxScore(scores: typeof lifeBalance) {
		return Math.max(...scores.map(s => s.score));
	}

	const maxScore = $derived(getMaxScore(lifeBalance));
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
	<!-- Welcome Section -->
	<div class="animate-fade-in">
		<h1 class="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
			Welcome back, <span class="text-gradient">John</span>! 👋
		</h1>
		<p class="text-lg text-gray-600 dark:text-gray-400">
			Here's your life at a glance
		</p>
	</div>

	<!-- Stats Grid -->
	<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up">
		{#each stats as stat}
			<Card variant="glass">
				<div class="space-y-2">
					<p class="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
					<div class="flex items-end justify-between">
						<p class="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
						<div class="flex items-center gap-1 text-sm {stat.trend === 'up' ? 'text-success-600' : 'text-danger-600'}">
							{#if stat.trend === 'up'}
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
								</svg>
							{:else}
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
								</svg>
							{/if}
							<span>{stat.change}</span>
						</div>
					</div>
				</div>
			</Card>
		{/each}
	</div>

	<!-- Main Content Grid -->
	<div class="grid lg:grid-cols-3 gap-8">
		<!-- Left Column: Goals & Milestones -->
		<div class="lg:col-span-2 space-y-6">
			<!-- AI Recommendations -->
			<div class="space-y-3">
				{#each recommendations as rec}
					<Card variant="flat" class="border-l-4 {rec.variant === 'success' ? 'border-success-500' : rec.variant === 'warning' ? 'border-warning-500' : 'border-primary-500'} !p-4 hover:scale-[1.01] transition-transform cursor-pointer">
						<div class="flex items-start gap-3">
							<div class="p-2 rounded-lg {rec.variant === 'success' ? 'bg-success-100 text-success-600 dark:bg-success-900/30' : rec.variant === 'warning' ? 'bg-warning-100 text-warning-600 dark:bg-warning-900/30' : 'bg-primary-100 text-primary-600 dark:bg-primary-900/30'}">
								{#if rec.type === 'insight'}
									<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
									</svg>
								{:else if rec.type === 'warning'}
									<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
									</svg>
								{:else}
									<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
									</svg>
								{/if}
							</div>
							<div class="flex-1">
								<h4 class="font-semibold text-gray-900 dark:text-white mb-1">{rec.title}</h4>
								<p class="text-sm text-gray-600 dark:text-gray-400">{rec.message}</p>
							</div>
						</div>
					</Card>
				{/each}
			</div>

			<!-- Active Goals -->
			<div>
				<div class="flex items-center justify-between mb-4">
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white">Active Goals</h2>
					<Button variant="primary" size="sm">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
						</svg>
						New Goal
					</Button>
				</div>
				<div class="space-y-4">
					{#each activeGoals as goal}
						<GoalCard {goal} onclick={() => window.location.href = `/goals/${goal.id}`} />
					{/each}
				</div>
			</div>

			<!-- Upcoming Milestones -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Upcoming Milestones</h3>
				<div class="space-y-3">
					{#each upcomingMilestones as milestone}
						<div class="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer">
							<div class="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<div class="flex-1 min-w-0">
								<p class="font-medium text-gray-900 dark:text-white">{milestone.title}</p>
								<p class="text-sm text-gray-600 dark:text-gray-400">{milestone.goal}</p>
							</div>
							<Badge variant="secondary" size="sm">{milestone.date}</Badge>
						</div>
					{/each}
				</div>
			</Card>
		</div>

		<!-- Right Column: Life Balance & Quick Actions -->
		<div class="space-y-6">
			<!-- Life Balance -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Life Balance</h3>
				
				<!-- Radar Chart Visualization -->
				<div class="relative w-full aspect-square mb-6">
					<svg viewBox="0 0 200 200" class="w-full h-full">
						<!-- Background circles -->
						{#each [0.2, 0.4, 0.6, 0.8, 1.0] as level}
							<polygon
								points="100,{100 - 80 * level} {100 + 69.28 * level},{100 - 40 * level} {100 + 69.28 * level},{100 + 40 * level} 100,{100 + 80 * level} {100 - 69.28 * level},{100 + 40 * level} {100 - 69.28 * level},{100 - 40 * level}"
								fill="none"
								stroke="currentColor"
								stroke-width="1"
								class="text-gray-200 dark:text-gray-700"
							/>
						{/each}
						
						<!-- Axes -->
						{#each lifeBalance as area, i}
							<line
								x1="100"
								y1="100"
								x2={100 + 80 * Math.cos((i * Math.PI * 2) / 6 - Math.PI / 2)}
								y2={100 + 80 * Math.sin((i * Math.PI * 2) / 6 - Math.PI / 2)}
								stroke="currentColor"
								stroke-width="1"
								class="text-gray-300 dark:text-gray-600"
							/>
						{/each}
						
						<!-- Data polygon -->
						<polygon
							points={lifeBalance.map((area, i) => {
								const radius = (area.score / 100) * 80;
								const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
								return `${100 + radius * Math.cos(angle)},${100 + radius * Math.sin(angle)}`;
							}).join(' ')}
							fill="url(#gradient)"
							fill-opacity="0.5"
							stroke="url(#gradient)"
							stroke-width="2"
							class="animate-scale-in"
						/>
						
						<!-- Gradient definition -->
						<defs>
							<linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
								<stop offset="0%" style="stop-color: rgb(14, 165, 233); stop-opacity: 1" />
								<stop offset="100%" style="stop-color: rgb(217, 70, 239); stop-opacity: 1" />
							</linearGradient>
						</defs>
					</svg>
				</div>

				<!-- Life Areas List -->
				<div class="space-y-3">
					{#each lifeBalance as area}
						<div>
							<div class="flex items-center justify-between mb-1 text-sm">
								<span class="font-medium text-gray-700 dark:text-gray-300">{area.area}</span>
								<span class="{area.color}">{area.score}%</span>
							</div>
							<ProgressBar 
								value={area.score} 
								variant={area.score > 70 ? 'success' : area.score > 40 ? 'primary' : 'danger'}
								size="sm"
							/>
						</div>
					{/each}
				</div>
			</Card>

			<!-- Quick Actions -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
				<div class="space-y-2">
					<Button variant="ghost" class="w-full justify-start">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
						</svg>
						Add Goal
					</Button>
					<Button variant="ghost" class="w-full justify-start">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
						</svg>
						Log Progress
					</Button>
					<Button variant="ghost" class="w-full justify-start">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
						</svg>
						Get AI Insights
					</Button>
					<Button variant="ghost" class="w-full justify-start">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
						</svg>
						View Recommendations
					</Button>
				</div>
			</Card>

			<!-- Activity Feed -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
				<div class="space-y-4">
					<div class="flex items-start gap-3">
						<div class="w-2 h-2 bg-success-500 rounded-full mt-2 animate-pulse"></div>
						<div>
							<p class="text-sm text-gray-900 dark:text-white font-medium">Logged workout</p>
							<p class="text-xs text-gray-500">2 hours ago</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<div class="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
						<div>
							<p class="text-sm text-gray-900 dark:text-white font-medium">Updated savings goal</p>
							<p class="text-xs text-gray-500">1 day ago</p>
						</div>
					</div>
					<div class="flex items-start gap-3">
						<div class="w-2 h-2 bg-accent-500 rounded-full mt-2"></div>
						<div>
							<p class="text-sm text-gray-900 dark:text-white font-medium">Completed milestone</p>
							<p class="text-xs text-gray-500">2 days ago</p>
						</div>
					</div>
				</div>
			</Card>
		</div>
	</div>
</div>
