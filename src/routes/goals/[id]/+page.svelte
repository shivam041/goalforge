<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '#lib/components/ui/Button.svelte';
	import ProgressBar from '#lib/components/ui/ProgressBar.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { heatClass, heatLabel, countup, fmtDay, parseDay } from '#lib/forge/sparks.ts';
	import { CATEGORIES } from '#lib/forge/types.ts';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	const goal = $derived(data.goal);

	let showLogProgress = $state(false);
	let showEdit = $state(false);
	let showAIChat = $state(false);
	let showMelt = $state(false);
	let planning = $state(false);
	let strikeValue = $state('');
	let strikeNote = $state('');
	let chatInput = $state('');
	let chatSending = $state(false);
	let chatMessages = $state<{ role: 'user' | 'assistant'; message: string; createdAt: string }[]>([]);

	$effect(() => {
		chatMessages = data.goal.counsel;
	});

	const maxHistory = $derived(Math.max(1, ...goal.history.map((p) => p.value)));
	const remaining = $derived(goal.target !== null ? goal.target - goal.current : 100 - goal.progress);
	const monthsLeft = $derived(
		goal.dueDate ? Math.round((parseDay(goal.dueDate).getTime() - Date.now()) / (86400000 * 30.4)) : null
	);
	const elapsedDays = $derived(
		Math.max(1, (Date.now() - parseDay(goal.startDate).getTime()) / 86400000)
	);

	const fmt = (v: number) =>
		goal.unit === '$' ? `$${v.toLocaleString()}` : `${v.toLocaleString()}${goal.unit && goal.unit !== '%' ? ` ${goal.unit}` : ''}`;

	const insights = $derived.by(() => {
		const out: { kind: string; tone: 'torch' | 'cool' | 'straw'; text: string }[] = [];
		const next = goal.milestones.find((m) => !m.completed);
		if (goal.status === 'completed') {
			out.push({ kind: 'quenched', tone: 'cool', text: 'This bar is off the anvil — the temper held. Name the next workpiece.' });
		} else {
			if (goal.dueDate && goal.history.length >= 2) {
				const days = Math.round((parseDay(goal.dueDate).getTime() - Date.now()) / 86400000);
				const first = goal.history[0];
				const last = goal.history[goal.history.length - 1];
				if (first && last && goal.target) {
					const ratePerDay = ((last.value - first.value) / goal.target) * 100 / Math.max(1, elapsedDays);
					if (ratePerDay > 0) {
						const projected = goal.progress + ratePerDay * days;
						if (projected >= 100) {
							out.push({ kind: 'ahead of heat', tone: 'torch', text: `At the logged pace the quench lands inside ${days} days — you're holding the temperature.` });
						} else {
							out.push({ kind: 'thin margin', tone: 'straw', text: `${days} days to quench day and the logged pace projects ~${Math.round(projected)}°. The fire needs more swings.` });
						}
					}
				}
			} else if (goal.dueDate && goal.history.length < 2) {
				out.push({ kind: 'unread metal', tone: 'cool', text: 'One strike on record — the smith needs a second reading before calling the pace.' });
			}
			if (next) {
				out.push({ kind: 'next hammer fall', tone: 'cool', text: `"${next.title}"${next.targetDate ? ` — due ${next.targetDate}` : ''} is the next strike due.` });
			}
			const open = goal.actions.filter((a) => !a.completed);
			if (open.length) {
				out.push({ kind: 'on the bench', tone: 'straw', text: `${open.length} action${open.length === 1 ? '' : 's'} open — "${open[0].title}" is first off the tongs.` });
			}
		}
		return out.slice(0, 3);
	});

	async function sendCounsel() {
		const message = chatInput.trim();
		if (!message || chatSending) return;
		chatSending = true;
		chatMessages = [...chatMessages, { role: 'user', message, createdAt: new Date().toISOString() }];
		chatInput = '';
		try {
			const res = await fetch(`/api/goals/${goal.id}/counsel`, {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ message })
			});
			const body = (await res.json()) as { reply?: string };
			if (body.reply) {
				chatMessages = [...chatMessages, { role: 'assistant', message: body.reply, createdAt: new Date().toISOString() }];
			}
		} catch {
			chatMessages = [...chatMessages, { role: 'assistant', message: 'The line to the reservoir dropped mid-strike. Try again.', createdAt: new Date().toISOString() }];
		} finally {
			chatSending = false;
		}
	}
</script>

<div class="max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10">
	<header class="datum flex-wrap gap-y-2 mb-12">
		<a href="/goals" class="datum-label hover:text-ink transition-colors inline-flex items-center gap-2">
			← back to the rack
		</a>
		<span class="datum-label ml-auto capitalize">workpiece · {goal.category} · {heatLabel(goal.progress)}</span>
	</header>

	<!-- Spec header — type first, actions in the margin -->
	<div class="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-end mb-14">
		<div class="ignite">
			<h1 class="display-page text-ink">{goal.title}</h1>
			{#if goal.description}
				<p class="text-smoke mt-4 max-w-[52ch] leading-relaxed">{goal.description}</p>
			{/if}
			<div class="flex flex-wrap gap-x-8 gap-y-2 mt-6 datum-label">
				<span>first heat {fmtDay(goal.startDate)}</span>
				{#if goal.dueDate}
					<span class="text-heat-ember">quench by {fmtDay(goal.dueDate)}</span>
				{/if}
				{#if goal.status === 'paused'}
					<span class="text-quench">out of the fire</span>
				{:else if goal.status === 'completed'}
					<span class="text-torch-600">quenched</span>
				{/if}
			</div>
		</div>
		<div class="flex flex-row flex-wrap lg:flex-col gap-2.5 lg:items-end">
			{#if goal.status !== 'completed'}
				<Button variant="heat" size="sm" onclick={() => (showLogProgress = true)}>
					<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>
					Log a strike
				</Button>
			{/if}
			<Button variant="plate" size="sm" onclick={() => (showAIChat = true)}>Consult the smith</Button>
			{#if goal.status !== 'completed'}
				<form method="POST" action="?/planYear" use:enhance={() => async ({ update }) => { planning = true; await update(); planning = false; }}>
					<Button variant="plate" size="sm" type="submit" disabled={planning}>{planning ? 'Planning…' : 'Plan the year'}</Button>
				</form>
			{/if}
			<Button variant="ghost" size="sm" onclick={() => (showEdit = true)}>Edit workpiece</Button>
			<Button variant="ghost" size="sm" class="text-ash hover:text-heat-ember" onclick={() => (showMelt = true)}>Melt down</Button>
			{#if form?.yearPlan}
				<p class="stamp w-full lg:text-right {form.yearPlan.milestones > 0 ? 'text-torch-600' : 'text-ash'}">
					{form.yearPlan.milestones > 0 ? `${form.yearPlan.milestones} hammer falls re-laid` : 'the reservoir is dark — the smith could not plan'}
				</p>
			{/if}
		</div>
	</div>

	<!-- Temperature band — the one instrument panel -->
	<div class="plate grain relative overflow-hidden p-6 sm:p-8 mb-16 {heatClass(goal.progress)}">
		<div class="absolute left-0 top-0 bottom-0 w-1.5" style="background: linear-gradient(180deg, var(--hb-to), var(--hb-from)); box-shadow: 0 0 14px var(--hb-glow)"></div>
		<div class="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6 sm:gap-8 pl-4">
			<div>
				<p class="datum-label mb-2">accumulated</p>
				<p class="font-display font-bold text-2xl sm:text-4xl text-ink mono-num">{goal.unit === '$' ? '$' : ''}<span use:countup={goal.current}>0</span>{goal.unit && goal.unit !== '$' && goal.unit !== '%' ? ` ${goal.unit}` : ''}</p>
				{#if goal.target !== null}
					<p class="datum-label mt-1.5">of {fmt(goal.target)}</p>
				{:else}
					<p class="datum-label mt-1.5">temperature reading</p>
				{/if}
			</div>
			<div>
				<p class="datum-label mb-2">temperature</p>
				<p class="font-display font-bold text-2xl sm:text-4xl text-heat-ember text-glow-heat mono-num"><span use:countup={goal.progress}>0</span>°</p>
				<div class="mt-4"><ProgressBar value={goal.progress} size="lg" /></div>
			</div>
			<div class="col-span-2 sm:col-span-1">
				<p class="datum-label mb-2">still to forge</p>
				<p class="font-display font-bold text-2xl sm:text-4xl text-torch-600 mono-num">{goal.target !== null ? fmt(remaining) : `${remaining}°`}</p>
				<p class="datum-label mt-1.5">{monthsLeft === null ? 'no quench day set' : monthsLeft < 0 ? 'past quench day' : monthsLeft === 0 ? 'quench day imminent' : `${monthsLeft} months of heat left`}</p>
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
				{#if goal.history.length === 0}
					<p class="text-sm text-smoke">No strikes on record — the first blow lands on the chart here.</p>
				{:else}
					<div class="h-52 border-b border-ink/[0.08]">
						<div class="flex items-end justify-between h-full gap-2 sm:gap-4">
							{#each goal.history as point}
								<div class="flex-1 flex flex-col items-center gap-2.5 h-full justify-end">
									<div
										class="w-full max-w-14 rounded-t-[3px] relative group cursor-default transition-all duration-300 hover:brightness-125 {heatClass((point.value / maxHistory) * 100)}"
										style="height: {Math.max(2, (point.value / maxHistory) * 92)}%;
											background: linear-gradient(180deg, var(--hb-to), var(--hb-from));
											box-shadow: 0 0 12px var(--hb-glow)"
									>
										<div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
											<div class="plate px-2 py-1 font-mono text-[10px] text-ink whitespace-nowrap">{fmt(point.value)}</div>
										</div>
									</div>
									<span class="datum-label">{point.label}</span>
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</section>

			<!-- Strikes -->
			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>02</strong> · hammer falls — {goal.milestones.filter((m) => m.completed).length} struck</span>
				</div>
				<div class="relative pl-8">
					<div class="absolute left-[7px] top-3 bottom-3 w-px bg-ink/[0.08]"></div>
					<div>
						{#each goal.milestones as m (m.id)}
							<div class="relative flex items-baseline gap-4 py-4 border-b border-ink/[0.06]">
								<form method="POST" action="?/toggleMilestone" use:enhance class="absolute -left-8 top-[1.35rem]">
									<input type="hidden" name="id" value={m.id} />
									<button type="submit" aria-label={m.completed ? `Unstrike ${m.title}` : `Strike ${m.title}`}
										class="w-[15px] h-[15px] rounded-full flex items-center justify-center cursor-pointer transition-colors
										{m.completed ? 'bg-heat-ember shadow-heat' : 'bg-white/60 border border-iron-300 hover:border-heat-ember'}">
										{#if m.completed}
											<svg class="w-2 h-2 text-iron-950" fill="none" stroke="currentColor" stroke-width="3.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
										{/if}
									</button>
								</form>
								<h4 class="font-display font-medium text-lg {m.completed ? 'text-smoke line-through decoration-iron-500' : 'text-ink'}">{m.title}</h4>
								<span class="datum-label ml-auto shrink-0">
									{#if m.completed && m.completedAt}struck {fmtDay(m.completedAt, { month: 'short', day: 'numeric' })}
									{:else if m.targetDate}target {fmtDay(m.targetDate, { month: 'short', day: 'numeric' })}{/if}
								</span>
							</div>
						{/each}
						<form method="POST" action="?/addMilestone" use:enhance class="relative flex items-baseline gap-3 py-4">
							<input name="title" required placeholder="+ next hammer fall" class="flex-1 bg-transparent border-0 border-b border-dashed border-iron-300 focus:border-heat-ember outline-none py-1 text-sm text-ink placeholder:text-ash font-sans" />
							<input name="date" type="date" class="bg-transparent border-0 border-b border-dashed border-iron-300 focus:border-heat-ember outline-none py-1 font-mono text-xs text-smoke" />
							<Button variant="ghost" size="sm" type="submit" strike={false}>add</Button>
						</form>
						{#if form?.msError}<p class="text-sm text-heat-ember mt-2">{form.msError}</p>{/if}
					</div>
				</div>
			</section>

			<!-- Workbench -->
			<section>
				<div class="datum mb-6">
					<span class="datum-label"><strong>03</strong> · the workbench — {goal.actions.filter((i) => i.completed).length} of {goal.actions.length} done</span>
				</div>
				<div>
					{#each goal.actions as item (item.id)}
						<form method="POST" action="?/toggleAction" use:enhance>
							<input type="hidden" name="id" value={item.id} />
							<label class="flex items-baseline gap-4 py-3.5 border-b border-ink/[0.06] cursor-pointer group">
								<input type="checkbox" checked={item.completed} onchange={(e) => e.currentTarget.closest('form')?.requestSubmit()} class="w-4 h-4 translate-y-0.5 rounded border-iron-300 bg-white accent-torch-500 cursor-pointer" />
								<p class="text-base {item.completed ? 'text-smoke line-through' : 'text-ink'} group-hover:text-heat-ember transition-colors">{item.title}</p>
								{#if item.dueDate}
									<span class="datum-label ml-auto shrink-0">due {fmtDay(item.dueDate, { month: 'short', day: 'numeric' })}</span>
								{/if}
							</label>
						</form>
					{/each}
					<form method="POST" action="?/addAction" use:enhance class="flex items-baseline gap-3 py-3.5">
						<input name="title" required placeholder="+ work to do" class="flex-1 bg-transparent border-0 border-b border-dashed border-iron-300 focus:border-heat-ember outline-none py-1 text-sm text-ink placeholder:text-ash font-sans" />
						<input name="date" type="date" class="bg-transparent border-0 border-b border-dashed border-iron-300 focus:border-heat-ember outline-none py-1 font-mono text-xs text-smoke" />
						<Button variant="ghost" size="sm" type="submit" strike={false}>add</Button>
					</form>
					{#if form?.actError}<p class="text-sm text-heat-ember mt-2">{form.actError}</p>{/if}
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
					<span class="datum-label"><strong>05</strong> · recent counsel</span>
				</div>
				{#if chatMessages.length === 0}
					<p class="text-sm text-smoke leading-relaxed">No counsel on record — the smith is at the anvil when you need him.</p>
				{:else}
					<div class="space-y-3">
						{#each chatMessages.slice(-3) as c (c.createdAt + c.message.slice(0, 12))}
							<div class="text-sm leading-relaxed {c.role === 'assistant' ? 'text-ink/80' : 'text-torch-700/90 pl-4 border-l border-torch-400/40'}">
								{c.message}
							</div>
						{/each}
					</div>
				{/if}
				<Button variant="plate" size="sm" class="mt-5" onclick={() => (showAIChat = true)}>Continue the counsel</Button>
			</section>
		</aside>
	</div>
</div>

<!-- Melt Down Modal -->
<Modal bind:open={showMelt} title="Melt the workpiece down?">
	<div class="space-y-4">
		<p class="text-sm text-smoke leading-relaxed">
			The workpiece goes back to scrap — its strikes, milestones, and heat history are lost for good.
			If it just needs a rest, pull it from the fire instead.
		</p>
		<div class="flex gap-3 justify-end">
			{#if goal.status === 'active' || goal.status === 'at-risk'}
				<form method="POST" action="?/pause" use:enhance={() => async ({ update }) => { showMelt = false; await update(); }}>
					<Button variant="plate" size="sm" type="submit">Pull from fire</Button>
				</form>
			{:else if goal.status === 'paused'}
				<form method="POST" action="?/resume" use:enhance={() => async ({ update }) => { showMelt = false; await update(); }}>
					<Button variant="plate" size="sm" type="submit">Back in the fire</Button>
				</form>
			{/if}
			<form method="POST" action="?/melt" use:enhance>
				<Button variant="heat" size="sm" type="submit">Melt it down</Button>
			</form>
		</div>
	</div>
</Modal>

<!-- Log Progress Modal -->
<Modal bind:open={showLogProgress} title="Log a strike">
	<form
		method="POST"
		action="?/strike"
		use:enhance={() => async ({ update }) => {
			await update();
			if (!form?.strikeError) { showLogProgress = false; strikeValue = ''; strikeNote = ''; }
		}}
		class="space-y-4"
	>
		<Input
			label={goal.target !== null ? `New total (${goal.unit || 'units'} of ${goal.target.toLocaleString()})` : 'New temperature (0–100)'}
			name="value" type="number" bind:value={strikeValue}
			placeholder={goal.target !== null ? String(Math.ceil(goal.current)) : '50'}
			error={form?.strikeError ?? ''}
			required
		/>
		<Input label="note — optional" name="note" bind:value={strikeNote} placeholder="Hit $7,500 after the transfer cleared" />
		<div class="flex gap-3 justify-end">
			<Button variant="ghost" size="sm" onclick={() => (showLogProgress = false)}>Cancel</Button>
			<Button variant="heat" size="sm" type="submit">Strike it in</Button>
		</div>
	</form>
</Modal>

<!-- Edit Workpiece Modal -->
<Modal bind:open={showEdit} title="Re-mark the workpiece" size="lg">
	<form
		method="POST"
		action="?/update"
		use:enhance={() => async ({ update }) => {
			await update();
			if (!form?.editError) showEdit = false;
		}}
		class="space-y-4"
	>
		<div class="grid sm:grid-cols-2 gap-4">
			<div class="sm:col-span-2">
				<Input label="Workpiece" name="title" value={goal.title} required />
			</div>
			<div class="sm:col-span-2">
				<label class="block">
					<span class="datum-label block mb-1.5">description</span>
					<textarea name="description" rows="2" class="input w-full resize-none">{goal.description}</textarea>
				</label>
			</div>
			<label class="block">
				<span class="datum-label block mb-1.5">band</span>
				<select name="category" class="input w-full capitalize">
					{#each CATEGORIES as c}
						<option value={c} selected={c === goal.category} class="capitalize">{c}</option>
					{/each}
				</select>
			</label>
			<div class="grid grid-cols-2 gap-4">
				<Input label="target" name="target" type="number" value={goal.target ?? ''} />
				<Input label="unit" name="unit" value={goal.unit} />
			</div>
			<Input label="quench by" name="dueDate" value={goal.dueDate ?? ''} placeholder="2027-03-01" />
		</div>
		{#if form?.editError}
			<p class="text-sm text-heat-ember">{form.editError}</p>
		{/if}
		<div class="flex gap-3 justify-end pt-2">
			<Button variant="ghost" size="sm" onclick={() => (showEdit = false)}>Cancel</Button>
			<Button variant="heat" size="sm" type="submit">Re-mark it</Button>
		</div>
	</form>
</Modal>

<!-- AI Chat Modal -->
<Modal bind:open={showAIChat} title="The smith's counsel" size="lg">
	<div class="space-y-4">
		<div class="space-y-3 max-h-96 overflow-y-auto">
			{#each chatMessages as c, i (i)}
				<div class="flex {c.role === 'assistant' ? 'justify-start' : 'justify-end'}">
					<div class="max-w-[80%] px-4 py-3 rounded-md text-sm leading-relaxed
						{c.role === 'assistant' ? 'bg-ink/[0.05] text-ink' : 'bg-torch-500/15 text-torch-700'}">
						{c.message}
						<p class="datum-label mt-1.5">{new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
					</div>
				</div>
			{/each}
			{#if chatSending}
				<div class="flex justify-start">
					<div class="max-w-[80%] px-4 py-3 rounded-md text-sm bg-ink/[0.05] text-smoke italic">The smith is reading the metal…</div>
				</div>
			{/if}
		</div>
		<div class="flex gap-2">
			<input
				type="text"
				bind:value={chatInput}
				placeholder="Ask the smith anything…"
				class="input flex-1"
				onkeydown={(e) => { if (e.key === 'Enter') sendCounsel(); }}
			/>
			<Button variant="heat" size="md" onclick={sendCounsel} disabled={chatSending || !chatInput.trim()}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
			</Button>
		</div>
	</div>
</Modal>
