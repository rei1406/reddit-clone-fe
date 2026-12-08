<script lang="ts">
	import CheckIcon from '@lucide/svelte/icons/check';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import EyeOffIcon from '@lucide/svelte/icons/eye-off';
	import XIcon from '@lucide/svelte/icons/x';
	import * as InputGroup from '#lib/components/ui/input-group/index.js';
	import { Progress } from '#lib/components/ui/progress/index.js';
	import { passwordChecks, passwordStrength } from '#lib/auth.js';
	import { cn } from '#lib/utils.js';
	import type { FullAutoFill } from 'svelte/elements';

	let {
		id,
		name,
		value = '',
		autocomplete,
		minlength,
		invalid = false,
		showStrength = false,
		oninput,
		onblur
	}: {
		id: string;
		name?: string;
		value?: string;
		autocomplete?: FullAutoFill;
		minlength?: number;
		invalid?: boolean;
		showStrength?: boolean;
		oninput?: (value: string) => void;
		onblur?: () => void;
	} = $props();

	let visible = $state(false);
	let meter = $derived(passwordStrength(value));
</script>

<div class="flex flex-col gap-2">
	<InputGroup.Root>
		<InputGroup.Input
			{id}
			{name}
			{autocomplete}
			{minlength}
			{onblur}
			aria-invalid={invalid}
			type={visible ? 'text' : 'password'}
			{value}
			oninput={(e) => oninput?.(e.currentTarget.value)}
		/>
		<InputGroup.Addon align="inline-end">
			<InputGroup.Button
				size="icon-xs"
				aria-label={visible ? 'Hide password' : 'Show password'}
				aria-pressed={visible}
				onclick={() => (visible = !visible)}
			>
				{#if visible}
					<EyeOffIcon />
				{:else}
					<EyeIcon />
				{/if}
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
	{#if showStrength}
		<div class="flex flex-col gap-1.5">
			<Progress
				value={meter.percent}
				class={cn(
					meter.score <= 2
						? '[&_[data-slot=progress-indicator]]:bg-destructive'
						: '[&_[data-slot=progress-indicator]]:bg-success'
				)}
			/>
			<p class={cn('text-xs', meter.score <= 2 ? 'text-destructive' : 'text-success')}>
				{meter.label}
			</p>
		</div>
		<ul class="flex flex-col gap-1">
			{#each passwordChecks(value) as check (check.label)}
				<li
					class={cn(
						'flex items-center gap-1.5 text-xs',
						check.met ? 'text-success' : 'text-destructive'
					)}
				>
					{#if check.met}
						<CheckIcon class="size-3.5" />
					{:else}
						<XIcon class="size-3.5" />
					{/if}
					{check.label}
				</li>
			{/each}
		</ul>
	{/if}
</div>