<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';

	// Mock data
	const stats = [
		{ label: 'active_goals', value: '8', change: '+2', trend: 'up', command: 'ls -l goals/' },
		{ label: 'completed', value: '12', change: '+4', trend: 'up', command: 'wc -l done.log' },
		{ label: 'progress', value: '75%', change: '+5%', trend: 'up', command: 'calc avg' },
		{ label: 'velocity', value: '92', change: '-3', trend: 'down', command: 'git diff HEAD~7' },
	];

	const lifeBalance = [
		{ area: 'Health', score: 85, color: 'text-neon-400' },
		{ area: 'Finance', score: 72, color: 'text-cyan-400' },
		{ area: 'Career', score: 90, color: 'text-purple-400' },
		{ area: 'Learning', score: 65, color: 'text-warning-400' },
		{ area: 'Creativity', score: 45, color: 'text-danger-400' },
		{ area: 'Relationships', score: 78, color: 'text-success-400' },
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

	const recommendations = [
		{
			type: 'success',
			icon: '✓',
			title: 'Crushing fitness goals',
			message: 'Running consistency +40% this month',
			variant: 'success' as const
		},
		{
			type: 'info',
			icon: '◆',
			title: 'Consider creativity goal',
			message: 'Life balance suggests adding artistic pursuit',
			variant: 'cyan' as const
		},
		{
			type: 'warning',
			icon: '!',
			title: 'Spanish learning behind',
			message: 'No practice in 7 days. Adjust schedule?',
			variant: 'warning' as const
		},
	];

	const maxScore = $derived(Math.max(...lifeBalance.map(s => s.score)));
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 page-transition">
	<!-- Terminal Header -->
	<div class="animate-fade-in">
		<div class="terminal-header mb-4">
			<div class="terminal-dot bg-danger-500"></div>
			<div class="terminal-dot bg-warning-500"></div>
			<div class="terminal-dot bg-success-500"></div>
			<span class="ml-2">dashboard.gf</span>
			<span class="ml-auto text-neon-400">user@goalforge</span>
		</div>
		<div class="mb-2">
			<span class="text-gray-500 font-mono text-sm">$ ./display</span>
			<span class="text-neon-400 font-mono text-sm ml-2 cursor-blink"></span>
		</div>
		<h1 class="text-4xl sm:text-5xl font-bold text-gray-100 mb-2 font-mono">
			> Welcome, <span class="text-gradient-neon">john_doe</span>
		</h1>
		<p class="text-gray-400 font-mono text-sm">
			Status: online • Last sync: 2m ago • Goals active: 8
		</p>
	</div>

	<!-- Stats Grid -->
	<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up">
		{#each stats as stat}
			<Card variant="terminal" class="group hover:border-neon-400/50 transition-all">
				<div class="terminal-header">
					<span class="text-neon-400">{stat.command}</span>
				</div>
				<div class="mt-3 space-y-2">
					<p class="text-xs text-gray-500 font-mono">{stat.label}</p>
					<div class="flex items-end justify-between">
						<p class="text-3xl font-bold text-neon-400 font-mono mono-num">{stat.value}</p>
						<div class="flex items-center gap-1 text-xs font-mono {stat.trend === 'up' ? 'text-success-400' : 'text-danger-400'}">
							{#if stat.trend === 'up'}
								<span>▲</span>
							{:else}
								<span>▼</span>
							{/if}
							<span>{stat.change}</span>
						</div>
					</div>
				</div>
			</Card>
		{/each}
	</div>

	<!-- Main Content Grid -->
	<div class="grid lg:grid-cols-3 gap-6">
		<!-- Left Column: Goals & AI -->
		<div class="lg:col-span-2 space-y-6">
			<!-- AI Insights Terminal -->
			<Card variant="elevated" class="relative overflow-hidden">
				<div class="terminal-chrome">
					<div class="terminal-dot bg-danger-500"></div>
					<div class="terminal-dot bg-warning-500"></div>
					<div class="terminal-dot bg-success-500"></div>
					<span class="text-xs font-mono text-gray-500 ml-2">ai_insights.log</span>
				</div>
				
				<div class="p-4 space-y-3">
					{#each recommendations as rec}
						<div class="flex items-start gap-3 p-3 bg-dark-bg-primary rounded-lg border border-gray-800 hover:border-{rec.variant}-500/30 transition-colors group">
							<div class="p-2 rounded bg-{rec.variant}-500/10 text-{rec.variant}-400 font-mono text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
								{rec.icon}
							</div>
							<div class="flex-1 min-w-0">
								<p class="text-sm font-semibold text-gray-100 font-mono mb-1">[{rec.type.toUpperCase()}] {rec.title}</p>
								<p class="text-xs text-gray-400 font-mono">{rec.message}</p>
							</div>
						</div>
					{/each}
				</div>
			</Card>

			<!-- Active Goals -->
			<div>
				<div class="flex items-center justify-between mb-4">
					<h2 class="text-xl font-bold text-gray-100 font-mono flex items-center gap-2">
						<span class="text-neon-400">></span> active_goals.list
					</h2>
					<Button variant="primary" size="sm">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
						</svg>
						<span class="font-mono">new</span>
					</Button>
				</div>
				<div class="space-y-4">
					{#each activeGoals as goal}
						<GoalCard {goal} onclick={() => window.location.href = `/goals/${goal.id}`} />
					{/each}
				</div>
			</div>
		</div>

		<!-- Right Column: Life Balance & Quick Actions -->
		<div class="space-y-6">
			<!-- Life Balance Radar -->
			<Card variant="elevated">
				<div class="terminal-header mb-4">
					<span class="text-neon-400">./balance --chart</span>
				</div>
				
				<!-- Radar Chart -->
				<div class="relative w-full aspect-square mb-6">
					<svg viewBox="0 0 200 200" class="w-full h-full">
						<!-- Background circles -->
						{#each [0.2, 0.4, 0.6, 0.8, 1.0] as level}
							<polygon
								points="100,{100 - 80 * level} {100 + 69.28 * level},{100 - 40 * level} {100 + 69.28 * level},{100 + 40 * level} 100,{100 + 80 * level} {100 - 69.28 * level},{100 + 40 * level} {100 - 69.28 * level},{100 - 40 * level}"
								fill="none"
								stroke="currentColor"
								stroke-width="1"
								class="text-gray-800"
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
								class="text-gray-800"
							/>
						{/each}
						
						<!-- Data polygon -->
						<polygon
							points={lifeBalance.map((area, i) => {
								const radius = (area.score / 100) * 80;
								const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
								return `${100 + radius * Math.cos(angle)},${100 + radius * Math.sin(angle)}`;
							}).join(' ')}
							fill="url(#neonGradient)"
							fill-opacity="0.3"
							stroke="url(#neonGradient)"
							stroke-width="2"
							class="animate-scale-in"
							style="filter: drop-shadow(0 0 10px rgba(94, 255, 0, 0.5));"
						/>
						
						<!-- Gradient definition -->
						<defs>
							<linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
								<stop offset="0%" style="stop-color: rgb(94, 255, 0); stop-opacity: 1" />
								<stop offset="100%" style="stop-color: rgb(34, 211, 238); stop-opacity: 1" />
							</linearGradient>
						</defs>
					</svg>
				</div>

				<!-- Life Areas List -->
				<div class="space-y-3">
					{#each lifeBalance as area}
						<div>
							<div class="flex items-center justify-between mb-1 text-xs font-mono">
								<span class="text-gray-400">{area.area.toLowerCase()}</span>
								<span class="{area.color}">{area.score}%</span>
							</div>
							<ProgressBar 
								value={area.score} 
								variant={area.score > 70 ? 'success' : area.score > 40 ? 'neon' : 'danger'}
								size="sm"
								glow={true}
							/>
						</div>
					{/each}
				</div>
			</Card>

			<!-- Quick Actions -->
			<Card variant="terminal">
				<div class="terminal-header mb-4">
					<span class="text-neon-400">./actions --quick</span>
				</div>
				<div class="space-y-2">
					<Button variant="ghost" class="w-full justify-start font-mono text-sm">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
						</svg>
						add_goal()
					</Button>
					<Button variant="ghost" class="w-full justify-start font-mono text-sm">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
						</svg>
						log_progress()
					</Button>
					<Button variant="ghost" class="w-full justify-start font-mono text-sm">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
						</svg>
						ai_insights()
					</Button>
					<Button variant="ghost" class="w-full justify-start font-mono text-sm">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
						</svg>
						recommendations()
					</Button>
				</div>
			</Card>

			<!-- System Status -->
			<Card variant="minimal" class="border border-gray-800/50">
				<div class="space-y-2 text-xs font-mono">
					<div class="flex items-center justify-between text-gray-500">
						<span>sys.status</span>
						<div class="flex items-center gap-2">
							<div class="status-dot-active"></div>
							<span class="text-neon-400">operational</span>
						</div>
					</div>
					<div class="flex items-center justify-between text-gray-500">
						<span>ai.engine</span>
						<span class="text-cyan-400">processing</span>
					</div>
					<div class="flex items-center justify-between text-gray-500">
						<span>sync.cloud</span>
						<span class="text-success-400">connected</span>
					</div>
					<div class="flex items-center justify-between text-gray-500">
						<span>cache.local</span>
						<span class="text-gray-400">72% used</span>
					</div>
				</div>
			</Card>
		</div>
	</div>
</div>
