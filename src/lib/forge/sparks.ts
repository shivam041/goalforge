/**
 * Hammer-strike spark burst — the forge's signature interaction.
 * Attach with `use:sparks` on any clickable element; each press throws
 * a handful of sparks from the click point. No-ops under reduced-motion.
 */

const COUNT = 9;

export function sparks(node: HTMLElement, enabled = true) {
	if (typeof window === 'undefined') return;
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
	let live = enabled;

	function burst(e: MouseEvent) {
		if (!live || reduced.matches) return;
		node.classList.remove('animate-strike');
		void node.offsetWidth;
		node.classList.add('animate-strike');
		const rect = node.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		for (let i = 0; i < COUNT; i++) {
			const s = document.createElement('span');
			s.className = 'spark';
			const angle = Math.random() * Math.PI * 2;
			const dist = 26 + Math.random() * 52;
			s.style.left = `${x}px`;
			s.style.top = `${y}px`;
			s.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
			s.style.setProperty('--sy', `${Math.sin(angle) * dist - 24}px`);
			node.appendChild(s);
			s.addEventListener('animationend', () => s.remove());
		}
	}

	node.addEventListener('click', burst);
	return {
		update(next: boolean) {
			live = next;
		},
		destroy: () => node.removeEventListener('click', burst)
	};
}

/** Temperature → CSS class bucket for heat-colored UI. */
export function heatClass(progress: number): 'heat-cold' | 'heat-warm' | 'heat-hot' | 'heat-white' {
	if (progress >= 90) return 'heat-white';
	if (progress >= 60) return 'heat-hot';
	if (progress >= 30) return 'heat-warm';
	return 'heat-cold';
}

export function heatLabel(progress: number): string {
	if (progress >= 90) return 'white-hot';
	if (progress >= 60) return 'forging';
	if (progress >= 30) return 'warming';
	return 'cold stock';
}

/**
 * Date-only strings ('2027-03-01') parse as UTC midnight in JS and display
 * one day early in western timezones — read them as UTC noon instead.
 */
export function parseDay(d: string): Date {
	return new Date(d.includes('T') ? d : `${d}T12:00:00.000Z`);
}

export function fmtDay(d: string | null | undefined, opts?: Intl.DateTimeFormatOptions): string {
	if (!d) return '';
	return parseDay(d).toLocaleDateString('en-US', opts ?? { month: 'short', day: 'numeric', year: 'numeric' });
}

/** Number ticker — counts a figure up on mount. Usage: use:countup={75} */
export function countup(node: HTMLElement, to: number) {
	const dur = 900;
	const start = performance.now();
	function tick(t: number) {
		const p = Math.min(1, (t - start) / dur);
		node.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
		if (p < 1) requestAnimationFrame(tick);
	}
	const raf = requestAnimationFrame(tick);
	return { destroy: () => cancelAnimationFrame(raf) };
}

/** Category → accent — the band each workpiece pours from. */
export const BAND_COLORS: Record<string, string> = {
	finance: '#2f68c0',
	health: '#f06423',
	career: '#7b6bc9',
	learning: '#d3ac4e',
	creativity: '#3fa37a',
	relationships: '#d95f8a',
	personal: '#8d8776'
};
export const bandColor = (c: string) => BAND_COLORS[c] ?? BAND_COLORS.personal;
