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
		`input ${hasError ? 'border-danger-500 focus:ring-danger-500' : ''} ${className}`
	);
</script>

<div class="space-y-2">
	{#if label}
		<label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
			{label}
			{#if required}
				<span class="text-danger-500">*</span>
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
		<p class="text-sm text-danger-600 dark:text-danger-400 animate-slide-down">
			{error}
		</p>
	{/if}
</div>
