<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';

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
		{ id: '1', date: '2027-03-01', type: 'milestone', title: 'Emergency fund quench', description: 'Complete the $10,000 emergency fund workpiece', goalId: '1', goalTitle: 'Save $10,000 Emergency Fund', category: 'finance' },
		{ id: '2', date: '2026-12-15', type: 'milestone', title: 'Spanish unit 5', description: 'Complete unit 5 of the Spanish course', goalId: '3', goalTitle: 'Learn Spanish', category: 'learning' },
		{ id: '3', date: '2026-12-05', type: 'milestone', title: '20-mile long run', description: 'Longest training run before the marathon', goalId: '2', goalTitle: 'Run Marathon', category: 'health' },
		{ id: '4', date: '2026-12-01', type: 'insight', title: 'Temper reading', description: 'Monthly assay suggests adding a creativity heat', category: 'personal' },
		{ id: '5', date: '2026-11-30', type: 'progress', title: 'Savings strike', description: 'Reached 75% of the emergency fund', goalId: '1', goalTitle: 'Save $10,000 Emergency Fund', category: 'finance' },
		{ id: '6', date: '2026-11-25', type: 'progress', title: 'Marathon heat', description: 'Completed week 12 of the training plan', goalId: '2', goalTitle: 'Run Marathon', category: 'health' },
		{ id: '7', date: '2026-10-01', type: 'completion', title: 'Get Fit — quenched', description: 'Reached target weight and body composition', goalId: '6', goalTitle: 'Get Fit', category: 'health' },
		{ id: '8', date: '2026-09-15', type: 'milestone', title: 'Side project launch', description: 'Beta launch of the SaaS workpiece', goalId: '4', goalTitle: 'Launch Side Project', category: 'career' },
		{ id: '9', date: '2026-08-01', type: 'milestone', title: 'First savings strike', description: 'Saved the first $2,500', goalId: '1', goalTitle: 'Save $10,000 Emergency Fund', category: 'finance' },
		{ id: '10', date: '2026-06-01', type: 'goal-created', title: 'Emergency fund entered the fire', description: 'Started the journey to financial security', goalId: '1', goalTitle: 'Save $10,000 Emergency Fund', category: 'finance' },
	];

	const typeStamp: Record<TimelineEvent['type'], { label: string; variant: 'torch' | 'heat' | 'cool' | 'straw' | 'cold' }> = {
		'goal-created': { label: 'ignited', variant: 'torch' },
		milestone: { label: 'struck', variant: 'heat' },
		progress: { label: 'heat rose', variant: 'straw' },
		completion: { label: 'quenched', variant: 'cool' },
		insight: { label: 'assay', variant: 'cold' },
	};

	let selectedCategory = $state<string>('all');
	const categories = ['all', 'health', 'finance', 'career', 'learning', 'creativity', 'personal'];

	const filteredEvents = $derived(
		selectedCategory === 'all' ? events : events.filter(e => e.category === selectedCategory)
	);

	const now = new Date();
	const futureEvents = $derived(filteredEvents.filter(e => new Date(e.date) > now));
	const pastEvents = $derived(filteredEvents.filter(e => new Date(e.date) <= now));

	function formatDate(dateStr: string) {
		return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	}

	function getRelativeTime(dateStr: string) {
		const days = Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86400000);
		if (days === 0) return 'today';
		if (days === 1) return 'tomorrow';
		if (days === -1) return 'yesterday';
		if (days < 0) return `${Math.abs(days)}d ago`;
		if (days < 7) return `in ${days}d`;
		if (days < 30) return `in ${Math.ceil(days / 7)}w`;
		return `in ${Math.ceil(days / 30)}mo`;
	}
</script>

{#snippet eventRow(event: TimelineEvent, index: number, future: boolean)}
	<div class="relative pl-8 md:pl-0 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-start ignite-item" style="--ignite-delay: {index * 0.06}s">
		<!-- Date side -->
		<div class="hidden md:block {index % 2 === 0 ? 'text-right' : 'order-3 text-left'}">
			<p class="font-mono text-sm {future ? 'text-heat-amber' : 'text-smoke'}">{formatDate(event.date)}</p>
			<p class="stamp mt-0.5">{getRelativeTime(event.date)}</p>
		</div>
		<div class="md:hidden stamp mb-1">{formatDate(event.date)} · {getRelativeTime(event.date)}</div>

		<!-- Rivet on the line -->
		<div class="absolute left-[7px] md:static top-1 md:top-0 flex md:justify-center">
			<div class="w-4 h-4 rounded-full {event.type === 'completion' ? 'bg-quench shadow-[0_0_10px_rgba(110,168,255,0.6)]' : future ? 'bg-heat-ember shadow-heat animate-heat-pulse' : 'bg-iron-600 border-2 border-iron-500'}"></div>
		</div>

		<!-- Entry card -->
		<div class="plate p-4 hover:border-torch-400/40 transition-colors {index % 2 === 0 ? '' : 'md:order-first'}">
			<div class="flex items-start gap-3">
				<div class="flex-1 min-w-0">
					<div class="flex items-center gap-2 mb-1.5 flex-wrap">
						<Badge variant={typeStamp[event.type].variant} size="sm">{typeStamp[event.type].label}</Badge>
						{#if event.category}<span class="stamp">{event.category}</span>{/if}
					</div>
					<h3 class="font-display font-semibold text-ink">{event.title}</h3>
					<p class="text-sm text-smoke mt-1">{event.description}</p>
					{#if event.goalTitle}
						<a href="/goals/{event.goalId}" class="stamp text-torch-300 hover:text-torch-200 mt-2 inline-block">→ {event.goalTitle}</a>
					{/if}
				</div>
			</div>
		</div>
	</div>
{/snippet}

<div class="max-w-[1100px] mx-auto px-4 sm:px-8 py-8 md:py-10">
	<header class="ignite mb-8">
		<p class="stamp-torch mb-2">heat log</p>
		<h1 class="display-page text-ink">Every strike,<br />stamped.</h1>
		<p class="text-smoke mt-3">The log runs through the now-stamp — strikes behind, heats ahead.</p>
	</header>

	<div class="flex flex-wrap gap-2 mb-10">
		{#each categories as category}
			<button
				onclick={() => (selectedCategory = category)}
				class="px-3.5 py-1.5 rounded-md font-mono text-xs uppercase tracking-[0.12em] transition-all capitalize
					{selectedCategory === category
					? 'bg-torch-500 text-iron-950 shadow-torch'
					: 'bg-iron-700/60 text-ash hover:text-ink hover:bg-iron-600'}"
			>
				{category}
			</button>
		{/each}
	</div>

	<!-- The log: a single riveted line through "now" -->
	<div class="relative">
		<div class="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-heat-ember/60 via-iron-600 to-iron-700/40"></div>

		{#if futureEvents.length > 0}
			<div class="mb-4 pl-8 md:pl-0 md:text-center">
				<span class="stamp-torch">still in the fire</span>
			</div>
			<div class="space-y-8 mb-14">
				{#each futureEvents as event, i}
					{@render eventRow(event, i, true)}
				{/each}
			</div>
		{/if}

		<!-- Now stamp -->
		<div class="relative z-10 flex pl-8 md:pl-0 md:justify-center mb-14">
			<div class="plate-rivets plate px-5 py-2 flex items-center gap-2.5 shadow-heat">
				<span class="w-2 h-2 rounded-full bg-heat-ember animate-heat-pulse"></span>
				<span class="stamp-torch">the forge is here</span>
			</div>
		</div>

		{#if pastEvents.length > 0}
			<div class="mb-4 pl-8 md:pl-0 md:text-center">
				<span class="stamp">already struck</span>
			</div>
			<div class="space-y-8">
				{#each pastEvents as event, i}
					{@render eventRow(event, i, false)}
				{/each}
			</div>
		{/if}
	</div>

	<!-- Tallies -->
	<div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-14">
		{#each [
			{ label: 'strikes logged', value: pastEvents.length },
			{ label: 'heats ahead', value: futureEvents.length },
			{ label: 'workpieces quenched', value: pastEvents.filter(e => e.type === 'completion').length },
			{ label: 'milestones struck', value: pastEvents.filter(e => e.type === 'milestone').length },
		] as s}
			<div class="plate plate-rivets p-4">
				<p class="stamp mb-2">{s.label}</p>
				<p class="font-display font-bold text-3xl text-ink mono-num">{s.value}</p>
			</div>
		{/each}
	</div>
</div>
