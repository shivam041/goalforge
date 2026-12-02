<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	// Mock goal data
	const goal = {
		id: '1',
		title: 'Save $10,000 Emergency Fund',
		description: 'Build financial security with a fully-funded emergency fund by saving consistently each month',
		progress: 75,
		status: 'active' as const,
		category: 'finance',
		dueDate: '2027-03-01',
		startDate: '2026-06-01',
		currentAmount: 7500,
		targetAmount: 10000,
	};

	const milestones = [
		{ id: 1, title: 'Save $2,500', completed: true, date: '2026-08-01', progress: 100 },
		{ id: 2, title: 'Save $5,000', completed: true, date: '2026-10-01', progress: 100 },
		{ id: 3, title: 'Save $7,500', completed: true, date: '2026-11-30', progress: 100 },
		{ id: 4, title: 'Save $10,000', completed: false, date: '2027-03-01', progress: 0 },
	];

	const actionItems = [
		{ id: 1, title: 'Set up automatic transfer of $400/month', completed: true, dueDate: '2026-06-15' },
		{ id: 2, title: 'Open high-yield savings account', completed: true, dueDate: '2026-06-20' },
		{ id: 3, title: 'Review and reduce monthly subscriptions', completed: true, dueDate: '2026-07-01' },
		{ id: 4, title: 'Increase savings to $450/month', completed: false, dueDate: '2026-12-15' },
		{ id: 5, title: 'Review progress and adjust if needed', completed: false, dueDate: '2027-01-01' },
	];

	const aiConversations = [
		{ id: 1, role: 'assistant', message: 'Great progress! You\'re ahead of schedule. At this rate, you\'ll reach your goal by February.', timestamp: '2026-11-30' },
		{ id: 2, role: 'user', message: 'Should I increase my monthly savings?', timestamp: '2026-11-30' },
		{ id: 3, role: 'assistant', message: 'Based on your current progress, you could increase to $450/month to reach your goal even faster. However, make sure this doesn\'t strain your budget.', timestamp: '2026-11-30' },
		{ id: 4, role: 'user', message: 'That sounds good. I got a raise so I can afford it.', timestamp: '2026-11-30' },
		{ id: 5, role: 'assistant', message: 'Excellent! I\'ve added that as an action item. Let me know when you\'ve set it up.', timestamp: '2026-11-30' },
	];

	const integrations = [
		{ id: 1, name: 'Plaid Bank Connection', status: 'connected', icon: '🏦', lastSync: '2 hours ago' },
	];

	const progressHistory = [
		{ month: 'Jun', amount: 800 },
		{ month: 'Jul', amount: 1600 },
		{ month: 'Aug', amount: 2500 },
		{ month: 'Sep', amount: 3300 },
		{ month: 'Oct', amount: 5000 },
		{ month: 'Nov', amount: 6200 },
		{ month: 'Dec', amount: 7500 },
	];

	let showLogProgress = $state(false);
	let showAIChat = $state(false);
	let newProgressAmount = $state('');
	let newMessage = $state('');

	const maxProgress = $derived(Math.max(...progressHistory.map(p => p.amount)));
</script>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
	<!-- Back Button -->
	<a href="/goals" class="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
		<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
		</svg>
		Back to Goals
	</a>

	<!-- Header -->
	<div class="flex flex-col lg:flex-row items-start justify-between gap-6">
		<div class="flex-1">
			<div class="flex items-center gap-3 mb-3">
				<div class="text-4xl">💰</div>
				<Badge variant="primary">Active</Badge>
				<Badge variant="secondary">{goal.category}</Badge>
			</div>
			<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-3">{goal.title}</h1>
			<p class="text-lg text-gray-600 dark:text-gray-400">{goal.description}</p>
			
			<div class="flex flex-wrap gap-4 mt-4 text-sm text-gray-600 dark:text-gray-400">
				<div class="flex items-center gap-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
					</svg>
					Started: {new Date(goal.startDate).toLocaleDateString()}
				</div>
				<div class="flex items-center gap-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					Target: {new Date(goal.dueDate).toLocaleDateString()}
				</div>
			</div>
		</div>

		<div class="flex flex-col gap-3">
			<Button variant="primary">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
				</svg>
				Edit Goal
			</Button>
			<Button variant="secondary" onclick={() => showLogProgress = true}>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
				</svg>
				Log Progress
			</Button>
			<Button variant="secondary" onclick={() => showAIChat = true}>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
				</svg>
				Ask AI
			</Button>
		</div>
	</div>

	<!-- Progress Overview -->
	<Card variant="gradient" class="text-white">
		<div class="grid md:grid-cols-3 gap-6">
			<div>
				<p class="text-white/80 mb-2">Current Progress</p>
				<p class="text-4xl font-bold">${goal.currentAmount.toLocaleString()}</p>
				<p class="text-white/80 text-sm mt-1">of ${goal.targetAmount.toLocaleString()}</p>
			</div>
			<div>
				<p class="text-white/80 mb-2">Completion</p>
				<p class="text-4xl font-bold">{goal.progress}%</p>
				<ProgressBar value={goal.progress} variant="success" size="lg" class="mt-2 !bg-white/20" />
			</div>
			<div>
				<p class="text-white/80 mb-2">Remaining</p>
				<p class="text-4xl font-bold">${(goal.targetAmount - goal.currentAmount).toLocaleString()}</p>
				<p class="text-white/80 text-sm mt-1">3 months to go</p>
			</div>
		</div>
	</Card>

	<!-- Main Content Grid -->
	<div class="grid lg:grid-cols-3 gap-6">
		<!-- Left Column -->
		<div class="lg:col-span-2 space-y-6">
			<!-- Progress Chart -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Progress Over Time</h3>
				<div class="h-64">
					<div class="flex items-end justify-between h-full gap-2">
						{#each progressHistory as point}
							<div class="flex-1 flex flex-col items-center gap-2">
								<div class="w-full bg-primary-100 dark:bg-primary-900/20 rounded-t-lg relative group cursor-pointer hover:bg-primary-200 dark:hover:bg-primary-900/30 transition-colors" 
									style="height: {(point.amount / maxProgress) * 100}%">
									<div class="absolute inset-0 gradient-primary rounded-t-lg opacity-80"></div>
									<!-- Tooltip -->
									<div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
										<div class="bg-gray-900 text-white text-xs rounded-lg px-2 py-1 whitespace-nowrap">
											${point.amount.toLocaleString()}
										</div>
									</div>
								</div>
								<span class="text-xs text-gray-600 dark:text-gray-400">{point.month}</span>
							</div>
						{/each}
					</div>
				</div>
			</Card>

			<!-- Milestones -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Milestones</h3>
				<div class="space-y-4">
					{#each milestones as milestone}
						<div class="flex items-start gap-4 p-4 rounded-lg {milestone.completed ? 'bg-success-50 dark:bg-success-900/20' : 'bg-gray-50 dark:bg-gray-800/50'} transition-all hover:scale-[1.02]">
							<div class="p-2 rounded-lg {milestone.completed ? 'bg-success-600 text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}">
								{#if milestone.completed}
									<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
									</svg>
								{:else}
									<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
									</svg>
								{/if}
							</div>
							<div class="flex-1">
								<h4 class="font-semibold text-gray-900 dark:text-white {milestone.completed ? 'line-through' : ''}">{milestone.title}</h4>
								<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Target: {new Date(milestone.date).toLocaleDateString()}</p>
								{#if !milestone.completed && milestone.progress > 0}
									<ProgressBar value={milestone.progress} size="sm" class="mt-2" />
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</Card>

			<!-- Action Items -->
			<Card variant="glass">
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Action Items</h3>
				<div class="space-y-2">
					{#each actionItems as item}
						<div class="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer">
							<input 
								type="checkbox" 
								checked={item.completed}
								class="mt-1 w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
							/>
							<div class="flex-1">
								<p class="font-medium text-gray-900 dark:text-white {item.completed ? 'line-through' : ''}">{item.title}</p>
								<p class="text-sm text-gray-600 dark:text-gray-400">Due: {new Date(item.dueDate).toLocaleDateString()}</p>
							</div>
						</div>
					{/each}
				</div>
			</Card>
		</div>

		<!-- Right Column -->
		<div class="space-y-6">
			<!-- AI Insights -->
			<Card variant="glass" class="border-2 border-primary-200 dark:border-primary-800">
				<div class="flex items-center gap-2 mb-4">
					<div class="p-2 gradient-primary rounded-lg text-white">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
						</svg>
					</div>
					<h3 class="text-lg font-semibold text-gray-900 dark:text-white">AI Insights</h3>
				</div>
				<div class="space-y-3">
					<div class="p-3 bg-success-50 dark:bg-success-900/20 rounded-lg border-l-4 border-success-500">
						<p class="text-sm text-gray-900 dark:text-white font-medium mb-1">🎉 Ahead of schedule!</p>
						<p class="text-xs text-gray-600 dark:text-gray-400">You're 2 weeks ahead of your target pace. Keep up the great work!</p>
					</div>
					<div class="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg border-l-4 border-primary-500">
						<p class="text-sm text-gray-900 dark:text-white font-medium mb-1">💡 Optimization tip</p>
						<p class="text-xs text-gray-600 dark:text-gray-400">Your high-yield savings account is earning 4.5% APY. You'll gain an extra $180 from interest.</p>
					</div>
					<div class="p-3 bg-accent-50 dark:bg-accent-900/20 rounded-lg border-l-4 border-accent-500">
						<p class="text-sm text-gray-900 dark:text-white font-medium mb-1">🎯 Recommendation</p>
						<p class="text-xs text-gray-600 dark:text-gray-400">Consider creating a "Home Down Payment" goal next - you're building great savings habits!</p>
					</div>
				</div>
			</Card>

			<!-- Integrations -->
			<Card variant="glass">
				<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Connected Integrations</h3>
				<div class="space-y-3">
					{#each integrations as integration}
						<div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
							<span class="text-2xl">{integration.icon}</span>
							<div class="flex-1 min-w-0">
								<p class="font-medium text-gray-900 dark:text-white text-sm">{integration.name}</p>
								<p class="text-xs text-gray-600 dark:text-gray-400">Synced {integration.lastSync}</p>
							</div>
							<Badge variant="success" size="sm" dot={true}>Connected</Badge>
						</div>
					{/each}
					<Button variant="ghost" class="w-full justify-center" size="sm">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
						</svg>
						Add Integration
					</Button>
				</div>
			</Card>

			<!-- Recent Conversations -->
			<Card variant="glass">
				<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent AI Conversations</h3>
				<div class="space-y-3 max-h-64 overflow-y-auto">
					{#each aiConversations.slice(0, 3) as conversation}
						<div class="flex gap-2 {conversation.role === 'assistant' ? 'justify-start' : 'justify-end'}">
							<div class="max-w-[80%] p-3 rounded-lg {conversation.role === 'assistant' 
								? 'bg-primary-100 dark:bg-primary-900/30 text-gray-900 dark:text-white' 
								: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'}">
								<p class="text-sm">{conversation.message}</p>
								<p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{new Date(conversation.timestamp).toLocaleDateString()}</p>
							</div>
						</div>
					{/each}
				</div>
				<Button variant="primary" class="w-full mt-4" size="sm" onclick={() => showAIChat = true}>
					Continue Conversation
				</Button>
			</Card>
		</div>
	</div>
</div>

<!-- Log Progress Modal -->
<Modal bind:open={showLogProgress} title="Log Progress">
	<div class="space-y-4">
		<Input
			label="Current Amount"
			type="number"
			bind:value={newProgressAmount}
			placeholder="7500"
		/>
		<div class="flex gap-3 justify-end">
			<Button variant="ghost" onclick={() => showLogProgress = false}>Cancel</Button>
			<Button variant="primary">Save Progress</Button>
		</div>
	</div>
</Modal>

<!-- AI Chat Modal -->
<Modal bind:open={showAIChat} title="Chat with AI" size="lg">
	<div class="space-y-4">
		<div class="space-y-3 max-h-96 overflow-y-auto">
			{#each aiConversations as conversation}
				<div class="flex gap-2 {conversation.role === 'assistant' ? 'justify-start' : 'justify-end'}">
					<div class="max-w-[80%] p-3 rounded-lg {conversation.role === 'assistant' 
						? 'bg-primary-100 dark:bg-primary-900/30' 
						: 'bg-gray-100 dark:bg-gray-800'}">
						<p class="text-sm text-gray-900 dark:text-white">{conversation.message}</p>
						<p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{new Date(conversation.timestamp).toLocaleDateString()}</p>
					</div>
				</div>
			{/each}
		</div>
		<div class="flex gap-2">
			<input
				type="text"
				bind:value={newMessage}
				placeholder="Ask me anything about your goal..."
				class="input flex-1"
			/>
			<Button variant="primary">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
				</svg>
			</Button>
		</div>
	</div>
</Modal>
