<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { heatClass, heatLabel } from '#lib/forge/sparks.ts';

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
		{ id: 1, name: 'Plaid Bank Connection', status: 'connected', lastSync: '2 hours ago' },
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
	let showMelt = $state(false);
	let newProgressAmount = $state('');
	let newMessage = $state('');

	const maxProgress = $derived(Math.max(...progressHistory.map(p => p.amount)));

	const insights = [
		{ kind: 'ahead of heat', tone: 'torch' as const, text: 'You\'re 2 weeks ahead of your target pace. Keep up the great work!' },
		{ kind: 'alloy tip', tone: 'cool' as const, text: 'Your high-yield savings account is earning 4.5% APY — an extra $180 of interest this year.' },
		{ kind: 'next workpiece', tone: 'straw' as const, text: 'Consider a "Home Down Payment" heat next — you\'re building strong savings habits.' },
	];
</script>

<div class="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 md:py-10">
	<a href="/goals" class="stamp hover:text-ink inline-flex items-center gap-2 mb-8 transition-colors">
		<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>
		back to the rack
	</a>

	<!-- Header -->
	<header class="ignite flex flex-col lg:flex-row items-start justify-between gap-6 mb-8">
		<div class="flex-1">
			<div class="flex items-center gap-2 mb-3">
				<span class="stamp whitespace-nowrap">workpiece № 01</span>
				<Badge variant="torch" pulse>in the fire · {heatLabel(goal.progress)}</Badge>
				<Badge variant="cold">{goal.category}</Badge>
			</div>
			<h1 class="display-page text-ink">{goal.title}</h1>
			<p class="text-smoke mt-3 max-w-xl leading-relaxed">{goal.description}</p>
			<div class="flex flex-wrap gap-5 mt-4 stamp">
				<span>first heat {new Date(goal.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
				<span class="text-heat-amber">quench by {new Date(goal.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
			</div>
		</div>
		<div class="flex flex-row lg:flex-col gap-2.5 shrink-0">
			<Button variant="heat" size="sm" onclick={() => (showLogProgress = true)}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>
				Log a strike
			</Button>
			<Button variant="plate" size="sm" onclick={() => (showAIChat = true)}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.9 9.9 0 01-4.25-.95L3 20l1.4-3.72A7.9 7.9 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
				Consult the smith
			</Button>
			<Button variant="ghost" size="sm">Edit workpiece</Button>
			<Button variant="ghost" size="sm" class="text-ash hover:text-heat-amber" onclick={() => (showMelt = true)}>Melt down</Button>
		</div>
	</header>

	<!-- Temperature gauge -->
	<div class="plate grain relative overflow-hidden p-6 mb-8">
		<div class="absolute left-0 top-0 bottom-0 w-1 {heatClass(goal.progress)}" style="background: linear-gradient(180deg, var(--hb-to), var(--hb-from)); box-shadow: 0 0 12px var(--hb-glow)"></div>
		<div class="grid md:grid-cols-3 gap-6 pl-3">
			<div>
				<p class="stamp mb-2">accumulated</p>
				<p class="font-display font-bold text-4xl text-ink mono-num">${goal.currentAmount.toLocaleString()}</p>
				<p class="stamp mt-1">of ${goal.targetAmount.toLocaleString()}</p>
			</div>
			<div>
				<p class="stamp mb-2">temperature</p>
				<p class="font-display font-bold text-4xl text-heat-amber text-glow-heat mono-num">{goal.progress}%</p>
				<div class="mt-3"><ProgressBar value={goal.progress} size="lg" /></div>
			</div>
			<div>
				<p class="stamp mb-2">still to forge</p>
				<p class="font-display font-bold text-4xl text-torch-300 mono-num">${(goal.targetAmount - goal.currentAmount).toLocaleString()}</p>
				<p class="stamp mt-1">3 months of heat left</p>
			</div>
		</div>
	</div>

	<div class="grid lg:grid-cols-3 gap-6">
		<!-- Left -->
		<div class="lg:col-span-2 space-y-6">
			<!-- Heat history -->
			<Card variant="plate" rivets>
				<p class="stamp-torch mb-1">heat history</p>
				<h3 class="font-display font-semibold text-xl text-ink mb-6">How the metal took temperature</h3>
				<div class="h-56">
					<div class="flex items-end justify-between h-full gap-2 sm:gap-3">
						{#each progressHistory as point, i}
							<div class="flex-1 flex flex-col items-center gap-2 h-full justify-end">
								<div
									class="w-full rounded-t-sm relative group cursor-default transition-all duration-200 hover:brightness-125 {heatClass((point.amount / maxProgress) * 100)}"
									style="height: {(point.amount / maxProgress) * 100}%;
										background: linear-gradient(180deg, var(--hb-to), var(--hb-from));
										box-shadow: 0 0 10px var(--hb-glow)"
								>
									<div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
										<div class="plate px-2 py-1 font-mono text-[10px] text-ink whitespace-nowrap">${point.amount.toLocaleString()}</div>
									</div>
								</div>
								<span class="stamp">{point.month}</span>
							</div>
						{/each}
					</div>
				</div>
			</Card>

			<!-- Milestones = strikes -->
			<Card variant="plate">
				<p class="stamp-torch mb-1">hammer falls</p>
				<h3 class="font-display font-semibold text-xl text-ink mb-5">Milestones — {milestones.filter(m => m.completed).length} struck</h3>
				<div class="relative pl-6">
					<div class="absolute left-[9px] top-2 bottom-2 w-[2px] bg-iron-600"></div>
					<div class="space-y-4">
						{#each milestones as m}
							<div class="relative flex items-start gap-4 p-4 rounded-md {m.completed ? 'bg-iron-800/50' : 'bg-iron-800/20 border border-dashed border-iron-600'}">
								<div class="absolute -left-6 top-5 w-5 h-5 rounded-full flex items-center justify-center
									{m.completed ? 'bg-heat-ember shadow-heat' : 'bg-iron-700 border-2 border-iron-600'}">
									{#if m.completed}
										<svg class="w-3 h-3 text-iron-950" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
									{/if}
								</div>
								<div class="flex-1 min-w-0">
									<h4 class="font-display font-medium {m.completed ? 'text-smoke line-through' : 'text-ink'}">{m.title}</h4>
									<p class="stamp mt-1">target {new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
								</div>
								{#if m.completed}
									<span class="stamp text-heat-amber">struck</span>
								{:else}
									<span class="stamp">awaiting</span>
								{/if}
							</div>
						{/each}
					</div>
				</div>
			</Card>

			<!-- Action items = the task list -->
			<Card variant="plate">
				<p class="stamp-torch mb-1">the workbench</p>
				<h3 class="font-display font-semibold text-xl text-ink mb-5">Action items</h3>
				<div class="space-y-2">
					{#each actionItems as item}
						<label class="flex items-start gap-3 p-3 rounded-md hover:bg-iron-800/50 transition-colors cursor-pointer">
							<input type="checkbox" checked={item.completed} class="mt-0.5 w-4 h-4 rounded border-iron-600 bg-iron-800 accent-torch-400 cursor-pointer" />
							<div class="flex-1">
								<p class="text-sm {item.completed ? 'text-smoke line-through' : 'text-ink'}">{item.title}</p>
								<p class="stamp mt-1">due {new Date(item.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
							</div>
						</label>
					{/each}
				</div>
			</Card>
		</div>

		<!-- Right -->
		<div class="space-y-6">
			<Card variant="inset">
				<p class="stamp-torch mb-4">smith's counsel</p>
				<div class="space-y-3">
					{#each insights as insight}
						<div class="p-3 rounded-md border-l-2 bg-iron-800/40
							{insight.tone === 'torch' ? 'border-torch-400' : insight.tone === 'cool' ? 'border-quench' : 'border-heat-straw'}">
							<Badge variant={insight.tone} size="sm">{insight.kind}</Badge>
							<p class="text-xs text-ink/80 mt-2 leading-relaxed">{insight.text}</p>
						</div>
					{/each}
				</div>
			</Card>

			<Card variant="plate" padding="sm">
				<p class="stamp-torch mb-3">forge links</p>
				{#each integrations as integration}
					<div class="flex items-center gap-3 p-3 bg-iron-800/50 rounded-md">
						<div class="w-8 h-8 rounded plate flex items-center justify-center text-torch-300">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>
						</div>
						<div class="flex-1 min-w-0">
							<p class="text-sm font-medium text-ink truncate">{integration.name}</p>
							<p class="stamp">synced {integration.lastSync}</p>
						</div>
						<Badge variant="cool" size="sm" pulse>linked</Badge>
					</div>
				{/each}
				<Button variant="ghost" size="sm" class="w-full mt-3 justify-center">+ link a feed</Button>
			</Card>

			<Card variant="plate" padding="sm">
				<p class="stamp-torch mb-3">recent counsel</p>
				<div class="space-y-2.5 max-h-60 overflow-y-auto">
					{#each aiConversations.slice(0, 3) as c}
						<div class="flex {c.role === 'assistant' ? 'justify-start' : 'justify-end'}">
							<div class="max-w-[85%] px-3 py-2 rounded-md text-xs leading-relaxed
								{c.role === 'assistant' ? 'bg-iron-800/70 text-ink/90' : 'bg-torch-500/15 text-torch-200'}">
								{c.message}
							</div>
						</div>
					{/each}
				</div>
				<Button variant="torch" size="sm" class="w-full mt-4" onclick={() => (showAIChat = true)}>Continue the counsel</Button>
			</Card>
		</div>
	</div>
</div>

<!-- Melt Down Modal -->
<Modal bind:open={showMelt} title="Melt the workpiece down?">
	<div class="space-y-4">
		<p class="text-sm text-smoke leading-relaxed">
			The workpiece goes back to scrap — its strikes, milestones, and heat history are lost.
			If it just needs a rest, pull it from the fire instead.
		</p>
		<div class="flex gap-3 justify-end">
			<Button variant="plate" size="sm" onclick={() => (showMelt = false)}>Pull from fire</Button>
			<Button variant="heat" size="sm" onclick={() => (showMelt = false)}>Melt it down</Button>
		</div>
	</div>
</Modal>

<!-- Log Progress Modal -->
<Modal bind:open={showLogProgress} title="Log a strike">
	<div class="space-y-4">
		<Input label="New total" type="number" bind:value={newProgressAmount} placeholder="7500" />
		<div class="flex gap-3 justify-end">
			<Button variant="ghost" size="sm" onclick={() => (showLogProgress = false)}>Cancel</Button>
			<Button variant="heat" size="sm">Strike it in</Button>
		</div>
	</div>
</Modal>

<!-- AI Chat Modal -->
<Modal bind:open={showAIChat} title="The smith's counsel" size="lg">
	<div class="space-y-4">
		<div class="space-y-3 max-h-96 overflow-y-auto">
			{#each aiConversations as c}
				<div class="flex {c.role === 'assistant' ? 'justify-start' : 'justify-end'}">
					<div class="max-w-[80%] px-4 py-3 rounded-md text-sm leading-relaxed
						{c.role === 'assistant' ? 'bg-iron-800/70 text-ink' : 'bg-torch-500/15 text-torch-200'}">
						{c.message}
						<p class="stamp mt-1.5">{new Date(c.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
					</div>
				</div>
			{/each}
		</div>
		<div class="flex gap-2">
			<input type="text" bind:value={newMessage} placeholder="Ask the smith anything…" class="input flex-1" />
			<Button variant="heat" size="md">
				<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
			</Button>
		</div>
	</div>
</Modal>
