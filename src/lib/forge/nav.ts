export interface NavItem {
	name: string;
	href: string;
	command: string;
	icon: string;
}

export const NAV_ITEMS: NavItem[] = [
	{
		name: 'The Floor',
		href: '/',
		command: 'floor',
		icon: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6'
	},
	{
		name: 'Stock Rack',
		href: '/goals',
		command: 'stock',
		icon: 'M4 6h16M4 12h16M4 18h10'
	},
	{
		name: 'Heat Log',
		href: '/timeline',
		command: 'log',
		icon: 'M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5'
	},
	{
		name: 'The Pour',
		href: '/calendar',
		command: 'pour',
		icon: 'M5 5h14v14H5zM5 9h14M8 3v4M16 3v4'
	},
	{
		name: 'Assay',
		href: '/insights',
		command: 'assay',
		icon: 'M9 3h6v4l4 12a2 2 0 01-2 2H7a2 2 0 01-2-2l4-12V3z'
	}
];
