<script lang="ts">
	type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

	interface Props {
		type?: InputType;
		value?: string | number;
		placeholder?: string;
		label?: string;
		error?: string;
		disabled?: boolean;
		required?: boolean;
		class?: string;
		oninput?: (e: Event & { currentTarget: HTMLInputElement }) => void;
		onchange?: (e: Event & { currentTarget: HTMLInputElement }) => void;
	}

	let {
		type = 'text',
		value = $bindable(''),
		placeholder = '',
		label = '',
		error = '',
		disabled = false,
		required = false,
		class: className = '',
		oninput,
		onchange
	}: Props = $props();

	const hasError = $derived(!!error);
	const inputClasses = $derived(
		`input ${hasError ? 'border-danger-500/50 focus:ring-danger-500/50 focus:border-danger-500' : ''} ${className}`
	);
</script>

<div class="space-y-2">
	{#if label}
		<label class="block text-sm font-medium text-gray-300 font-mono">
			{label}
			{#if required}
				<span class="text-danger-400">*</span>
			{/if}
		</label>
	{/if}
	
	<input
		{type}
		bind:value
		{placeholder}
		{disabled}
		{required}
		class={inputClasses}
		{oninput}
		{onchange}
	/>
	
	{#if hasError}
		<p class="text-sm text-danger-400 animate-slide-down font-mono flex items-center gap-2">
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
			</svg>
			{error}
		</p>
	{/if}
</div>
