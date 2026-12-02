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
		active: 'primary',
		paused: 'secondary',
		completed: 'success',
		'at-risk': 'danger'
	}[goal.status] as 'primary' | 'secondary' | 'success' | 'danger');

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
		
		if (days < 0) return 'Overdue';
		if (days === 0) return 'Today';
		if (days === 1) return 'Tomorrow';
		if (days < 7) return `${days} days`;
		if (days < 30) return `${Math.ceil(days / 7)} weeks`;
		return `${Math.ceil(days / 30)} months`;
	}
</script>

<Card variant="glass" hoverable={true} {onclick} class="group">
	<div class="space-y-4">
		<!-- Header -->
		<div class="flex items-start justify-between gap-4">
			<div class="flex-1 min-w-0">
				<div class="flex items-center gap-2 mb-2">
					<span class="text-2xl">{categoryIcons[goal.category] || '🎯'}</span>
					<Badge variant={statusVariant} size="sm">
						{goal.status}
					</Badge>
				</div>
				<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-1 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
					{goal.title}
				</h3>
				<p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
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
							stroke-width="4"
							fill="none"
							class="text-gray-200 dark:text-gray-700"
						/>
						<circle
							cx="32"
							cy="32"
							r="28"
							stroke="currentColor"
							stroke-width="4"
							fill="none"
							stroke-dasharray="{2 * Math.PI * 28}"
							stroke-dashoffset="{2 * Math.PI * 28 * (1 - goal.progress / 100)}"
							class="text-primary-600 transition-all duration-500"
							stroke-linecap="round"
						/>
					</svg>
					<div class="absolute inset-0 flex items-center justify-center">
						<span class="text-sm font-semibold text-gray-900 dark:text-white">
							{Math.round(goal.progress)}%
						</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Progress Bar -->
		<ProgressBar 
			value={goal.progress} 
			variant={goal.progress > 75 ? 'success' : goal.progress > 25 ? 'primary' : 'danger'}
			animated={true}
		/>

		<!-- Footer -->
		<div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
			{#if goal.dueDate}
				<div class="flex items-center gap-1">
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
					</svg>
					<span>{formatDate(goal.dueDate)}</span>
				</div>
			{/if}
			
			{#if goal.lastUpdate}
				<div class="flex items-center gap-1">
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Updated {formatDate(goal.lastUpdate)}</span>
				</div>
			{/if}
		</div>
	</div>
</Card>
