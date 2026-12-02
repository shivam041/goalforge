<script lang="ts">
	import Button from './ui/Button.svelte';
	import Navigation from './Navigation.svelte';

	let showNotifications = $state(false);
	
	const notifications = [
		{ id: 1, title: 'Goal milestone reached!', message: 'You\'ve completed 75% of your savings goal', time: '2h ago', unread: true },
		{ id: 2, title: 'Weekly review ready', message: 'Your AI analysis is ready to view', time: '1d ago', unread: true },
		{ id: 3, title: 'New recommendation', message: 'Consider adding a fitness goal', time: '2d ago', unread: false },
	];
</script>

<header class="sticky top-0 z-50 glass-strong border-b border-gray-200 dark:border-gray-700">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16">
			<!-- Logo -->
			<div class="flex items-center gap-3">
				<div class="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
					<span class="text-white text-xl font-bold">G</span>
				</div>
				<div>
					<h1 class="text-xl font-bold text-gradient">GoalForge</h1>
					<p class="text-xs text-gray-500 dark:text-gray-400">Your Life OS</p>
				</div>
			</div>

			<!-- Navigation -->
			<Navigation />

			<!-- Actions -->
			<div class="flex items-center gap-3">
				<!-- Notifications -->
				<div class="relative">
					<button
						onclick={() => showNotifications = !showNotifications}
						class="relative p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
					>
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
						</svg>
						{#if notifications.some(n => n.unread)}
							<span class="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full animate-pulse"></span>
						{/if}
					</button>

					{#if showNotifications}
						<div class="absolute right-0 mt-2 w-80 glass-strong rounded-xl shadow-2xl overflow-hidden animate-slide-down">
							<div class="p-4 border-b border-gray-200 dark:border-gray-700">
								<h3 class="font-semibold text-gray-900 dark:text-white">Notifications</h3>
							</div>
							<div class="max-h-96 overflow-y-auto">
								{#each notifications as notification}
									<div class="p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors {notification.unread ? 'bg-primary-50 dark:bg-primary-900/10' : ''}">
										<div class="flex items-start gap-3">
											{#if notification.unread}
												<span class="w-2 h-2 bg-primary-500 rounded-full mt-2"></span>
											{/if}
											<div class="flex-1 min-w-0">
												<p class="font-medium text-gray-900 dark:text-white text-sm">{notification.title}</p>
												<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
												<p class="text-xs text-gray-500 dark:text-gray-500 mt-1">{notification.time}</p>
											</div>
										</div>
									</div>
								{/each}
							</div>
							<div class="p-3 text-center border-t border-gray-200 dark:border-gray-700">
								<button class="text-sm text-primary-600 dark:text-primary-400 hover:underline">
									View all notifications
								</button>
							</div>
						</div>
					{/if}
				</div>

				<!-- Profile -->
				<div class="flex items-center gap-2 glass rounded-full px-3 py-1.5">
					<div class="w-8 h-8 gradient-accent rounded-full flex items-center justify-center">
						<span class="text-white text-sm font-semibold">JD</span>
					</div>
					<span class="hidden sm:inline text-sm font-medium text-gray-900 dark:text-white">John Doe</span>
				</div>
			</div>
		</div>
	</div>
</header>
