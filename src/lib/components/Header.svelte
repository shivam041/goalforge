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

<header class="sticky top-0 z-50 bg-dark-bg-secondary/80 backdrop-blur-xl border-b border-gray-800">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16">
			<!-- Logo with terminal aesthetic -->
			<div class="flex items-center gap-4">
				<div class="flex items-center gap-3 group cursor-pointer">
					<div class="relative">
						<div class="w-10 h-10 bg-dark-bg-primary border-2 border-neon-400 rounded-lg flex items-center justify-center group-hover:border-neon-500 transition-colors">
							<span class="text-neon-400 text-xl font-bold font-mono group-hover:scale-110 transition-transform">G</span>
						</div>
						<div class="absolute -top-1 -right-1 w-2 h-2 bg-neon-400 rounded-full animate-pulse"></div>
					</div>
					<div>
						<h1 class="text-lg font-bold text-gradient-neon font-mono">GoalForge</h1>
						<p class="text-xs text-gray-500 font-mono">&gt; life.os.v2</p>
					</div>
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
						class="relative p-2.5 rounded-lg text-gray-400 hover:text-neon-400 hover:bg-dark-bg-tertiary transition-all duration-200 group"
					>
						<svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
						</svg>
						{#if notifications.some(n => n.unread)}
							<span class="absolute top-1.5 right-1.5 w-2 h-2 bg-neon-400 rounded-full animate-pulse"></span>
						{/if}
					</button>

					{#if showNotifications}
						<div class="absolute right-0 mt-2 w-80 terminal-card-elevated animate-slide-down">
							<!-- Terminal header -->
							<div class="terminal-chrome">
								<div class="terminal-dot bg-danger-500"></div>
								<div class="terminal-dot bg-warning-500"></div>
								<div class="terminal-dot bg-success-500"></div>
								<span class="text-xs font-mono text-gray-500 ml-2">notifications.log</span>
							</div>
							
							<div class="p-4 border-b border-gray-800">
								<h3 class="font-semibold text-gray-100 font-mono">System Notifications</h3>
							</div>
							<div class="max-h-96 overflow-y-auto">
								{#each notifications as notification}
									<div class="p-4 border-b border-gray-800 hover:bg-dark-bg-tertiary transition-colors {notification.unread ? 'bg-neon-400/5' : ''}">
										<div class="flex items-start gap-3">
											{#if notification.unread}
												<span class="w-2 h-2 bg-neon-400 rounded-full mt-2 animate-pulse"></span>
											{/if}
											<div class="flex-1 min-w-0">
												<p class="font-medium text-gray-100 text-sm">{notification.title}</p>
												<p class="text-sm text-gray-400 mt-1">{notification.message}</p>
												<p class="text-xs text-gray-600 mt-1 font-mono">{notification.time}</p>
											</div>
										</div>
									</div>
								{/each}
							</div>
							<div class="p-3 text-center border-t border-gray-800 bg-dark-bg-tertiary">
								<button class="text-sm text-neon-400 hover:text-neon-500 font-mono transition-colors">
									view_all --verbose
								</button>
							</div>
						</div>
					{/if}
				</div>

				<!-- Profile -->
				<div class="flex items-center gap-2 terminal-card px-3 py-1.5 hover:border-neon-400/50 transition-colors cursor-pointer group">
					<div class="w-8 h-8 bg-gradient-to-br from-neon-400 to-cyan-400 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
						<span class="text-dark-bg-primary text-sm font-bold font-mono">JD</span>
					</div>
					<span class="hidden sm:inline text-sm font-medium text-gray-100 font-mono">john_doe</span>
					<div class="w-1.5 h-1.5 bg-neon-400 rounded-full animate-pulse"></div>
				</div>
			</div>
		</div>
	</div>
</header>
