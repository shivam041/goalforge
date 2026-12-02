<script lang="ts">
	/**
	 * The Crucible — the forge's living object.
	 * A furnace mouth holding a molten pool; its temperature is the sum of all
	 * active work. heat: 0–100 drives pool color, glow, and ember density.
	 */
	interface Props {
		heat: number;
		class?: string;
	}
	let { heat, class: className = '' }: Props = $props();

	const h = $derived(Math.max(0, Math.min(100, heat)));

	// Temper spectrum: cooled steel → straw → ember → white-hot
	const pool = $derived(
		h >= 85
			? { a: '#ffe9c4', b: '#ffb65c', glow: 0.9 }
			: h >= 60
				? { a: '#ffb65c', b: '#ff7a29', glow: 0.7 }
				: h >= 30
					? { a: '#e8c56a', b: '#b4691f', glow: 0.45 }
					: { a: '#6ea8ff', b: '#2a58ab', glow: 0.3 }
	);

	const embers = $derived(
		Array.from({ length: Math.round(4 + (h / 100) * 10) }, (_, i) => ({
			left: 30 + ((i * 37) % 40) + ((i * 13) % 7) / 2,
			size: 2 + ((i * 11) % 4),
			dur: 4.5 + ((i * 17) % 30) / 10,
			delay: ((i * 23) % 50) / 10,
			x: -14 + ((i * 29) % 30)
		}))
	);
</script>

<div class="relative {className}" role="img" aria-label="The forge — furnace heat at {Math.round(h)} percent">
	<!-- Heat bloom behind the vessel -->
	<div
		class="absolute inset-0 -z-10 rounded-full blur-3xl animate-heat-pulse"
		style="background: radial-gradient(closest-side, rgba(255,122,41,{pool.glow * 0.35}), transparent 70%)"
	></div>

	<svg viewBox="0 0 240 220" class="w-full h-auto">
		<defs>
			<linearGradient id="poolGrad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color={pool.a} />
				<stop offset="100%" stop-color={pool.b} />
			</linearGradient>
			<linearGradient id="vesselGrad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#28344a" />
				<stop offset="100%" stop-color="#0e1219" />
			</linearGradient>
			<radialGradient id="innerGlow" cx="50%" cy="30%" r="80%">
				<stop offset="0%" stop-color={pool.a} stop-opacity="0.55" />
				<stop offset="100%" stop-color={pool.b} stop-opacity="0" />
			</radialGradient>
		</defs>

		<!-- Furnace arch -->
		<path
			d="M40 200 L40 110 Q40 30 120 30 Q200 30 200 110 L200 200"
			fill="none" stroke="#3a4a66" stroke-width="3" opacity="0.9"
		/>
		<path
			d="M52 200 L52 112 Q52 42 120 42 Q188 42 188 112 L188 200"
			fill="#0e1219" stroke="#1c2432" stroke-width="1.5"
		/>
		<!-- Inner heat glow inside the arch -->
		<ellipse cx="120" cy="120" rx="62" ry="70" fill="url(#innerGlow)" opacity={0.35 + pool.glow * 0.4} />

		<!-- Vessel -->
		<path
			d="M70 132 L170 132 L158 192 Q120 200 82 192 Z"
			fill="url(#vesselGrad)" stroke="#3a4a66" stroke-width="2"
		/>
		<!-- Molten pool -->
		<ellipse cx="120" cy="132" rx="50" ry="9" fill="url(#poolGrad)" style="filter: drop-shadow(0 0 {8 + pool.glow * 14}px rgba(255,150,60,{pool.glow}))" />
		<ellipse cx="120" cy="131" rx="36" ry="5.5" fill={pool.a} opacity="0.85" class="animate-molten-flow" style="transform-origin: 120px 131px" />
		<!-- Meniscus highlight -->
		<path d="M74 130 Q120 122 166 130" fill="none" stroke={pool.a} stroke-width="1.4" opacity="0.7" />

		<!-- Pour lip -->
		<path d="M170 132 L186 126 L184 136 L170 140 Z" fill="#1c2432" stroke="#3a4a66" stroke-width="1.5" />
		<circle cx="182" cy="141" r="2.2" fill={pool.b} opacity="0.9" />

		<!-- Heat gauge -->
		<g font-family="Martian Mono, monospace" font-size="7" fill="#8b94a7">
			{#each [0, 25, 50, 75, 100] as t}
				<line x1="212" y1={196 - t * 1.6} x2="218" y2={196 - t * 1.6} stroke="#3a4a66" stroke-width="1.5" />
				<text x="222" y={199 - t * 1.6}>{t}</text>
			{/each}
			<rect x="208" y={196 - h * 1.6} width="6" height={h * 1.6} fill="url(#poolGrad)" rx="2" />
			<line x1="204" y1={196 - h * 1.6} x2="216" y2={196 - h * 1.6} stroke={pool.a} stroke-width="2" />
		</g>

		<!-- Base plate -->
		<line x1="30" y1="200" x2="210" y2="200" stroke="#3a4a66" stroke-width="3" />
		<line x1="40" y1="205" x2="200" y2="205" stroke="#1c2432" stroke-width="2" />
	</svg>

	<!-- Rising embers -->
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		{#each embers as e}
			<span
				class="ember"
				style="left: {e.left}%; top: 58%; width: {e.size}px; height: {e.size}px;
					--ember-dur: {e.dur}s; --ember-delay: {e.delay}s; --ember-x: {e.x}px"
			></span>
		{/each}
	</div>
</div>
