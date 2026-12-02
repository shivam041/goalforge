<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import GoalCard from '#lib/components/GoalCard.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import { CATEGORIES } from '#lib/forge/types.ts';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let searchQuery = $state('');
	let selectedFilter = $state<'all' | 'active' | 'paused' | 'completed' | 'at-risk'>('all');
	let selectedCategory = $state<string>('all');
	let showForge = $state(false);
	let forgeTitle = $state('');
	let forgeCategory = $state('personal');

	$effect(() => {
		if (form?.values?.title) forgeTitle = form.values.title;
		if (form?.values?.category) forgeCategory = form.values.category;
	});

	const goals = $derived(data.goals);
	const categories = ['all', ...CATEGORIES];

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
		atRisk: goals.filter(g => g.status === 'at-risk').length,
		paused: goals.filter(g => g.status === 'paused').length,
		completed: goals.filter(g => g.status === 'completed').length,
	});

	const racks = $derived([
		{ key: 'all' as const, label: 'all stock', count: statusCounts.all },
		{ key: 'active' as const, label: 'in the fire', count: statusCounts.active },
		{ key: 'at-risk' as const, label: 'losing heat', count: statusCounts.atRisk },
		{ key: 'paused' as const, label: 'cooling', count: statusCounts.paused },
		{ key: 'completed' as const, label: 'quenched', count: statusCounts.completed },
	]);

	function pickTemplate(name: string, category: string) {
		forgeTitle = name;
		forgeCategory = category;
		showForge = true;
	}

	const templates = [
		{ name: 'Build a savings stack', blurb: 'Automated transfers, escalating contributions toward a hard number', category: 'finance' },
		{ name: 'Train for distance', blurb: 'Progressive weekly mileage with a race-day target', category: 'health' },
		{ name: 'Learn a skill', blurb: 'Deliberate practice blocks and milestone assessments', category: 'learning' },
		{ name: 'Ship a side project', blurb: 'Scope, build, launch — a workpiece with an edge', category: 'career' },
		{ name: 'Creative practice', blurb: 'A recurring making ritual — coldest band on your temper map', category: 'creativity' },
		{ name: 'Deepen relationships', blurb: 'Scheduled time with the people who matter — measured by presence', category: 'relationships' },
	];
</script>

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">
	<header class="datum mb-10">
		<span class="datum-label"><strong>stock rack</strong> · {filteredGoals.length} of {goals.length} workpieces</span>
		<span class="ml-auto"><Button variant="heat" size="sm" onclick={() => { forgeTitle = ''; forgeCategory = 'personal'; showForge = true; }}>+ forge a new heat</Button></span>
	</header>

	<h1 class="display-page text-ink mb-10">
		Every bar<br /><span class="font-extralight text-smoke">on the rack.</span>
	</h1>

	<!-- Instrument strip -->
	<div class="border-y border-white/[0.08] py-5 mb-2 space-y-4">
		<div class="grid md:grid-cols-[1fr_auto] gap-4 items-center">
			<Input bind:value={searchQuery} placeholder="Search the rack — title or description" />
			<div class="flex flex-wrap gap-2">
				{#each racks as rack}
					<button
						onclick={() => (selectedFilter = rack.key)}
						class="px-3 py-1.5 rounded-md font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-150
							{selectedFilter === rack.key
							? 'bg-torch-500 text-iron-950 shadow-torch'
							: 'text-ash hover:text-ink bg-white/[0.05] hover:bg-white/[0.09]'}"
					>
						{rack.label} <span class="opacity-60">×{rack.count}</span>
					</button>
				{/each}
			</div>
		</div>
		<div class="flex flex-wrap gap-x-4 gap-y-2">
			{#each categories as category}
				<button
					onclick={() => (selectedCategory = category)}
					class="datum-label transition-colors capitalize
						{selectedCategory === category ? 'text-heat-amber' : 'hover:text-ink'}"
				>
					{category}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredGoals.length === 0}
		<div class="py-10">
			<EmptyState
				title="The rack is bare"
				message="Nothing on the rack matches that heat. Clear the filters or forge something new."
			>
				<Button variant="plate" size="sm" onclick={() => { searchQuery = ''; selectedFilter = 'all'; selectedCategory = 'all'; }}>
					Clear the search
				</Button>
			</EmptyState>
		</div>
	{:else}
		<div class="ignite mb-20">
			{#each filteredGoals as goal, i (goal.id)}
				<GoalCard {goal} index={i} />
			{/each}
		</div>
	{/if}

	<!-- The idea bin — ruled strips, not cards -->
	<section id="idea-bin">
		<div class="datum mb-3">
			<span class="datum-label"><strong>the idea bin</strong> · raw stock waiting for heat</span>
		</div>
		<p class="text-sm text-smoke mb-2 max-w-lg">Shapes other smiths have pulled from the bin. Pick one, give it a date, put it in the fire.</p>
		<div class="grid md:grid-cols-2">
			{#each templates as t, i}
				<button
					onclick={() => pickTemplate(t.name, t.category)}
					class="group relative py-6 pr-4 text-left border-b border-white/[0.08] {i % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'} transition-colors duration-300 hover:bg-white/[0.02] ignite-item"
					style="--ignite-delay: {i * 0.06}s"
				>
					<div class="flex items-baseline gap-3">
						<span class="datum-label">{String(i + 1).padStart(2, '0')}</span>
						<h3 class="font-display font-semibold text-lg text-ink group-hover:text-heat-amber transition-colors">{t.name}</h3>
						<span class="ml-auto datum-label">{t.category}</span>
					</div>
					<p class="text-sm text-smoke mt-1.5 pl-8 leading-relaxed">{t.blurb}</p>
					<span class="datum-label pl-8 mt-2 block opacity-0 group-hover:opacity-100 transition-opacity text-torch-300">→ pick this bar</span>
				</button>
			{/each}
		</div>
	</section>
</div>

<!-- Forge a new heat -->
<Modal bind:open={showForge} title="Forge a new heat" size="lg">
	<form method="POST" action="?/create" class="space-y-4">
		<div class="grid sm:grid-cols-2 gap-4">
			<div class="sm:col-span-2">
				<Input label="Workpiece" name="title" bind:value={forgeTitle} placeholder="Ship the first paid release" required />
			</div>
			<div class="sm:col-span-2">
				<label class="block">
					<span class="datum-label block mb-1.5">description</span>
					<textarea name="description" rows="2" class="input w-full resize-none" placeholder="What does quenched look like?">{form?.values?.description ?? ''}</textarea>
				</label>
			</div>
			<label class="block">
				<span class="datum-label block mb-1.5">band</span>
				<select name="category" bind:value={forgeCategory} class="input w-full capitalize">
					{#each CATEGORIES as c}
						<option value={c} class="capitalize">{c}</option>
					{/each}
				</select>
			</label>
			<div class="grid grid-cols-2 gap-4">
				<Input label="target" name="target" type="number" value={form?.values?.target ?? ''} placeholder="10000" />
				<Input label="unit" name="unit" value={form?.values?.unit ?? ''} placeholder="$ · % · mi · books" />
			</div>
			<Input label="quench by" name="dueDate" value={form?.values?.dueDate ?? ''} placeholder="2027-03-01" />
			<div class="sm:col-span-2">
				<label class="block">
					<span class="datum-label block mb-1.5">hammer falls — one per line, optional</span>
					<textarea name="milestones" rows="3" class="input w-full resize-none font-mono text-xs" placeholder="Save $2,500&#10;Save $5,000"></textarea>
				</label>
			</div>
		</div>
		{#if form?.createError}
			<p class="text-sm text-heat-ember">{form.createError}</p>
		{/if}
		<div class="flex gap-3 justify-end pt-2">
			<Button variant="ghost" size="sm" onclick={() => (showForge = false)}>Set it back</Button>
			<Button variant="heat" size="sm" type="submit">Into the fire</Button>
		</div>
	</form>
</Modal>
