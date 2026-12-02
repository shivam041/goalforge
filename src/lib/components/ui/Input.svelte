<script lang="ts">
	type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
	let uid = `gf-in-${Math.random().toString(36).slice(2, 8)}`;

	interface Props {
		type?: InputType;
		name?: string;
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
		name = '',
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
</script>

<div class="space-y-2">
	{#if label}
		<label for={uid} class="block stamp">
			{label}
			{#if required}
				<span class="text-heat-ember">*</span>
			{/if}
		</label>
	{/if}

	<input
		id={uid}
		{name}
		{type}
		bind:value
		{placeholder}
		{disabled}
		{required}
		aria-invalid={!!error}
		aria-describedby={error ? `${uid}-err` : undefined}
		class="input {error ? 'border-heat-ember/60 focus:ring-heat-ember/50 focus:border-heat-ember' : ''} {className}"
		{oninput}
		{onchange}
	/>

	{#if error}
		<p id="{uid}-err" class="text-sm text-heat-ember font-mono flex items-center gap-2">
			{error}
		</p>
	{/if}
</div>
