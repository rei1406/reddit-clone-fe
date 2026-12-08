<script lang="ts">
	import { createForm } from '@tanstack/svelte-form';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import PasswordInput from '#lib/components/password-input.svelte';
	import { passwordError } from '#lib/auth.js';

	const form = createForm(() => ({
		defaultValues: { password: '', confirmPassword: '' },
		onSubmit: () => {}
	}));
</script>

<svelte:head>
	<title>Reset password · reddit clone</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<Card.Title>Choose a new password</Card.Title>
		<Card.Description>Your new password must be different from previous ones.</Card.Description>
	</Card.Header>
	<Card.Content>
		<!-- shortcut: form is presentational, wire it to the Rust API when it exists -->
		<form
			class="flex flex-col gap-6"
			onsubmit={(e) => {
				e.preventDefault();
				e.stopPropagation();
				form.handleSubmit();
			}}
		>
			<Field.Group>
				<form.Field
					name="password"
					validators={{
						onChange: ({ value }) => passwordError(value),
						onBlur: ({ value }) => passwordError(value)
					}}
				>
					{#snippet children(field)}
						<Field.Field data-invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
							<Field.Label for="password">New password</Field.Label>
							<PasswordInput
								id="password"
								name={field.name}
								value={field.state.value}
								autocomplete="new-password"
								invalid={field.state.meta.isTouched && !field.state.meta.isValid}
								showStrength
								oninput={(value) => field.handleChange(value)}
								onblur={field.handleBlur}
							/>
							{#if field.state.meta.isTouched && field.state.meta.errors[0]}
								<Field.Error>{field.state.meta.errors[0]}</Field.Error>
							{/if}
						</Field.Field>
					{/snippet}
				</form.Field>
				<form.Field
					name="confirmPassword"
					validators={{
						onChangeListenTo: ['password'],
						onChange: ({ value, fieldApi }) =>
							value === fieldApi.form.getFieldValue('password') ? undefined : 'Passwords do not match.',
						onBlur: ({ value, fieldApi }) =>
							value === fieldApi.form.getFieldValue('password') ? undefined : 'Passwords do not match.'
					}}
				>
					{#snippet children(field)}
						<Field.Field data-invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
							<Field.Label for="confirm-password">Confirm password</Field.Label>
							<PasswordInput
								id="confirm-password"
								name={field.name}
								value={field.state.value}
								autocomplete="new-password"
								invalid={field.state.meta.isTouched && !field.state.meta.isValid}
								oninput={(value) => field.handleChange(value)}
								onblur={field.handleBlur}
							/>
							{#if field.state.meta.isTouched && field.state.meta.errors[0]}
								<Field.Error>{field.state.meta.errors[0]}</Field.Error>
							{/if}
						</Field.Field>
					{/snippet}
				</form.Field>
				<Button type="submit" class="w-full">Update password</Button>
			</Field.Group>
		</form>
	</Card.Content>
	<Card.Footer class="justify-center">
		<p class="text-muted-foreground text-sm">
			<a href="/login" class="text-foreground hover:no-underline underline underline-offset-4">Back to sign in</a>
		</p>
	</Card.Footer>
</Card.Root>