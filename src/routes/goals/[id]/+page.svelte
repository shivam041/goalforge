<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { heatClass, heatLabel, countup } from '#lib/forge/sparks.ts';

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

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">
	<header class="datum flex-wrap gap-y-2 mb-12">
		<a href="/goals" class="datum-label hover:text-ink transition-colors inline-flex items-center gap-2">
			← back to the rack
		</a>
		<span class="datum-label ml-auto">workpiece <strong>№ 01</strong> · {goal.category} · {heatLabel(goal.progress)}</span>
	</header>

	<!-- Spec header — type first, actions in the margin -->
	<div class="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-end mb-14">
		<div class="ignite">
			<h1 class="display-page text-ink">{goal.title}</h1>
			<p class="text-smoke mt-4 max-w-[52ch] leading-relaxed">{goal.description}</p>
			<div class="flex flex-wrap gap-x-8 gap-y-2 mt-6 datum-label">
				<span>first heat {new Date(goal.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
				<span class="text-heat-amber">quench by {new Date(goal.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
			</div>
		</div>
		<div class="flex flex-row lg:flex-col gap-2.5 lg:items-end">
			<Button variant="heat" size="sm" onclick={() => (showLogProgress = true)}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>
				Log a strike
			</Button>
			<Button variant="plate" size="sm" onclick={() => (showAIChat = true)}>Consult the smith</Button>
			<Button variant="ghost" size="sm">Edit workpiece</Button>
			<Button variant="ghost" size="sm" class="text-ash hover:text-heat-amber" onclick={() => (showMelt = true)}>Melt down</Button>
		</div>
	</div>

	<!-- Temperature band — the one instrument panel -->
	<div class="plate grain relative overflow-hidden p-6 sm:p-8 mb-16 {heatClass(goal.progress)}">
		<div class="absolute left-0 top-0 bottom-0 w-1.5" style="background: linear-gradient(180deg, var(--hb-to), var(--hb-from)); box-shadow: 0 0 14px var(--hb-glow)"></div>
		<div class="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6 sm:gap-8 pl-4">
			<div>
				<p class="datum-label mb-2">accumulated</p>
				<p class="font-display font-bold text-2xl sm:text-4xl text-ink mono-num">$<span use:countup={goal.currentAmount}>0</span></p>
				<p class="datum-label mt-1.5">of ${goal.targetAmount.toLocaleString()}</p>
			</div>
			<div>
				<p class="datum-label mb-2">temperature</p>
				<p class="font-display font-bold text-2xl sm:text-4xl text-heat-amber text-glow-heat mono-num"><span use:countup={goal.progress}>0</span>°</p>
				<div class="mt-4"><ProgressBar value={goal.progress} size="lg" /></div>
			</div>
			<div class="col-span-2 sm:col-span-1">
				<p class="datum-label mb-2">still to forge</p>
				<p class="font-display font-bold text-2xl sm:text-4xl text-torch-300 mono-num">${(goal.targetAmount - goal.currentAmount).toLocaleString()}</p>
				<p class="datum-label mt-1.5">3 months of heat left</p>
			</div>
		</div>
	</div>

	<div class="grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-16">
		<div class="space-y-16">
			<!-- Heat history -->
			<section>
				<div class="datum mb-8">
					<span class="datum-label"><strong>01</strong> · heat history</span>
				</div>
				<div class="h-52 border-b border-white/[0.08]">
					<div class="flex items-end justify-between h-full gap-2 sm:gap-4">
						{#each progressHistory as point}
							<div class="flex-1 flex flex-col items-center gap-2.5 h-full justify-end">
								<div
									class="w-full max-w-14 rounded-t-[3px] relative group cursor-default transition-all duration-300 hover:brightness-125 {heatClass((point.amount / maxProgress) * 100)}"
									style="height: {(point.amount / maxProgress) * 92}%;
										background: linear-gradient(180deg, var(--hb-to), var(--hb-from));
										box-shadow: 0 0 12px var(--hb-glow)"
								>
									<div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
										<div class="plate px-2 py-1 font-mono text-[10px] text-ink whitespace-nowrap">${point.amount.toLocaleString()}</div>
									</div>
								</div>
								<span class="datum-label">{point.month}</span>
							</div>
						{/each}
					</div>
				</div>
			</section>

			<!-- Strikes -->
			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>02</strong> · hammer falls — {milestones.filter(m => m.completed).length} struck</span>
				</div>
				<div class="relative pl-8">
					<div class="absolute left-[7px] top-3 bottom-3 w-px bg-white/[0.1]"></div>
					<div>
						{#each milestones as m}
							<div class="relative flex items-baseline gap-4 py-4 border-b border-white/[0.06]">
								<div class="absolute -left-8 top-[1.35rem] w-[15px] h-[15px] rounded-full flex items-center justify-center
									{m.completed ? 'bg-heat-ember shadow-heat' : 'bg-iron-800 border border-iron-500'}">
									{#if m.completed}
										<svg class="w-2 h-2 text-iron-950" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
									{/if}
								</div>
								<h4 class="font-display font-medium text-lg {m.completed ? 'text-smoke line-through decoration-iron-500' : 'text-ink'}">{m.title}</h4>
								<span class="datum-label ml-auto shrink-0">
									{#if m.completed}struck {new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}{:else}target {new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}{/if}
								</span>
							</div>
						{/each}
					</div>
				</div>
			</section>

			<!-- Workbench -->
			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>03</strong> · the workbench — {actionItems.filter(i => i.completed).length} of {actionItems.length} done</span>
				</div>
				<div>
					{#each actionItems as item}
						<label class="flex items-baseline gap-4 py-3.5 border-b border-white/[0.06] cursor-pointer group">
							<input type="checkbox" checked={item.completed} class="w-4 h-4 translate-y-0.5 rounded border-iron-600 bg-iron-800 accent-torch-400 cursor-pointer" />
							<p class="text-base {item.completed ? 'text-smoke line-through' : 'text-ink'} group-hover:text-heat-amber transition-colors">{item.title}</p>
							<span class="datum-label ml-auto shrink-0">due {new Date(item.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
						</label>
					{/each}
				</div>
			</section>
		</div>

		<!-- Margin column -->
		<aside class="space-y-12">
			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>04</strong> · smith's counsel</span>
				</div>
				<div class="space-y-5">
					{#each insights as insight}
						<div class="pl-4 border-l-2 {insight.tone === 'torch' ? 'border-torch-400/50' : insight.tone === 'cool' ? 'border-quench/50' : 'border-heat-straw/50'}">
							<span class="datum-label">{insight.kind}</span>
							<p class="text-sm text-ink/80 mt-1.5 leading-relaxed">{insight.text}</p>
						</div>
					{/each}
				</div>
			</section>

			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>05</strong> · forge links</span>
				</div>
				{#each integrations as integration}
					<div class="flex items-baseline gap-3 py-3 border-b border-white/[0.06]">
						<div class="flex-1 min-w-0">
							<p class="text-sm font-medium text-ink truncate">{integration.name}</p>
							<p class="datum-label mt-0.5">synced {integration.lastSync} · linked</p>
						</div>
						<span class="w-1.5 h-1.5 rounded-full bg-torch-400 animate-heat-pulse"></span>
					</div>
				{/each}
				<Button variant="ghost" size="sm" class="mt-4">+ link a feed</Button>
			</section>

			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>06</strong> · recent counsel</span>
				</div>
				<div class="space-y-3">
					{#each aiConversations.slice(0, 3) as c}
						<div class="text-sm leading-relaxed {c.role === 'assistant' ? 'text-ink/80' : 'text-torch-200/90 pl-4 border-l border-torch-400/40'}">
							{c.message}
						</div>
					{/each}
				</div>
				<Button variant="plate" size="sm" class="mt-5" onclick={() => (showAIChat = true)}>Continue the counsel</Button>
			</section>
		</aside>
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
						{c.role === 'assistant' ? 'bg-white/[0.06] text-ink' : 'bg-torch-500/15 text-torch-200'}">
						{c.message}
						<p class="datum-label mt-1.5">{new Date(c.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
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
