<script lang="ts">
	import Card from './ui/Card.svelte';
	import Badge from './ui/Badge.svelte';
	import ProgressBar from './ui/ProgressBar.svelte';

	interface Goal {
		id: string;
		title: string;
		description: string;
		progress: number;
		status: 'active' | 'paused' | 'completed' | 'at-risk';
		category: string;
		dueDate?: string;
		lastUpdate?: string;
	}

	interface Props {
		goal: Goal;
		onclick?: () => void;
	}

	let { goal, onclick }: Props = $props();

	const statusVariant = $derived({
		active: 'neon',
		paused: 'secondary',
		completed: 'success',
		'at-risk': 'danger'
	}[goal.status] as 'neon' | 'secondary' | 'success' | 'danger');

	const categoryIcons: Record<string, string> = {
		health: '💪',
		finance: '💰',
		career: '🎯',
		learning: '📚',
		creativity: '🎨',
		relationships: '❤️',
		personal: '✨'
	};

	function formatDate(dateStr?: string) {
		if (!dateStr) return '';
		const date = new Date(dateStr);
		const now = new Date();
		const diff = date.getTime() - now.getTime();
		const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
		
		if (days < 0) return 'overdue';
		if (days === 0) return 'today';
		if (days === 1) return '1d';
		if (days < 7) return `${days}d`;
		if (days < 30) return `${Math.ceil(days / 7)}w`;
		return `${Math.ceil(days / 30)}mo`;
	}
</script>

<Card variant="terminal" hoverable={true} onclick={onclick} class="group relative overflow-hidden">
	<!-- Scan line effect -->
	<div class="scan-line animate-scan"></div>
	
	<div class="space-y-4">
		<!-- Terminal header -->
		<div class="terminal-header">
			<div class="terminal-dot bg-danger-500"></div>
			<div class="terminal-dot bg-warning-500"></div>
			<div class="terminal-dot bg-success-500"></div>
			<span class="ml-auto">{goal.category}.goal</span>
		</div>

		<!-- Header -->
		<div class="flex items-start justify-between gap-4">
			<div class="flex-1 min-w-0">
				<div class="flex items-center gap-2 mb-2">
					<span class="text-2xl">{categoryIcons[goal.category] || '🎯'}</span>
					<Badge variant={statusVariant} size="sm" pulse={goal.status === 'active'}>
						{goal.status}
					</Badge>
				</div>
				<h3 class="text-lg font-semibold text-gray-100 mb-1 truncate group-hover:text-neon-400 transition-colors font-mono">
					{goal.title}
				</h3>
				<p class="text-sm text-gray-400 line-clamp-2 font-mono">
					{goal.description}
				</p>
			</div>
			
			<!-- Progress Circle -->
			<div class="flex-shrink-0">
				<div class="relative w-16 h-16">
					<svg class="transform -rotate-90 w-16 h-16">
						<circle
							cx="32"
							cy="32"
							r="28"
							stroke="currentColor"
							stroke-width="3"
							fill="none"
							class="text-dark-bg-tertiary"
						/>
						<circle
							cx="32"
							cy="32"
							r="28"
							stroke="currentColor"
							stroke-width="3"
							fill="none"
							stroke-dasharray="{2 * Math.PI * 28}"
							stroke-dashoffset="{2 * Math.PI * 28 * (1 - goal.progress / 100)}"
							class="text-neon-400 transition-all duration-500"
							stroke-linecap="round"
							style="filter: drop-shadow(0 0 5px rgba(94, 255, 0, 0.5));"
						/>
					</svg>
					<div class="absolute inset-0 flex items-center justify-center">
						<span class="text-sm font-bold text-neon-400 font-mono">
							{Math.round(goal.progress)}%
						</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Progress Bar -->
		<ProgressBar 
			value={goal.progress} 
			variant={goal.progress > 75 ? 'success' : goal.progress > 25 ? 'neon' : 'danger'}
			glow={true}
		/>

		<!-- Footer -->
		<div class="flex items-center justify-between text-xs font-mono text-gray-500">
			{#if goal.dueDate}
				<div class="flex items-center gap-1">
					<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>{formatDate(goal.dueDate)}</span>
				</div>
			{/if}
			
			{#if goal.lastUpdate}
				<div class="flex items-center gap-1">
					<div class="w-1.5 h-1.5 rounded-full bg-neon-400 animate-pulse"></div>
					<span>updated {formatDate(goal.lastUpdate)}</span>
				</div>
			{/if}
		</div>
	</div>
</Card>
