<script lang="ts">
	import { createForm } from '@tanstack/svelte-form';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { emailError } from '#lib/auth.js';

	const form = createForm(() => ({
		defaultValues: { email: '' },
		onSubmit: () => {}
	}));
</script>

<svelte:head>
	<title>Forgot password · reddit clone</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<Card.Title>Forgot your password?</Card.Title>
		<Card.Description>Enter your email and we'll send you a reset link.</Card.Description>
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
					name="email"
					validators={{
						onChange: ({ value }) => emailError(value),
						onBlur: ({ value }) => emailError(value)
					}}
				>
					{#snippet children(field)}
						<Field.Field data-invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
							<Field.Label for="email">Email</Field.Label>
							<Input
								id="email"
								name={field.name}
								type="email"
								autocomplete="email"
								placeholder="you@example.com"
								value={field.state.value}
								oninput={(e) => field.handleChange(e.currentTarget.value)}
								onblur={field.handleBlur}
								aria-invalid={field.state.meta.isTouched && !field.state.meta.isValid}
							/>
							{#if field.state.meta.isTouched && field.state.meta.errors[0]}
								<Field.Error>{field.state.meta.errors[0]}</Field.Error>
							{/if}
						</Field.Field>
					{/snippet}
				</form.Field>
				<Button type="submit" class="w-full">Send reset link</Button>
			</Field.Group>
		</form>
	</Card.Content>
	<Card.Footer class="justify-center">
		<p class="text-muted-foreground text-sm">
			Remembered it?
			<a href="/login" class="text-foreground hover:no-underline underline underline-offset-4">Back to sign in</a>
		</p>
	</Card.Footer>
</Card.Root>