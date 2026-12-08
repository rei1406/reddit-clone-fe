<script lang="ts">
	import { createForm } from '@tanstack/svelte-form';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import GoogleButton from '#lib/components/google-button.svelte';
	import PasswordInput from '#lib/components/password-input.svelte';
	import { emailError, passwordError, usernameError } from '#lib/auth.js';

	const form = createForm(() => ({
		defaultValues: { username: '', email: '', password: '' },
		onSubmit: () => {}
	}));
</script>

<svelte:head>
	<title>Register · reddit clone</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<Card.Title>Create an account</Card.Title>
		<Card.Description>Join the conversation in a few seconds.</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-6">
		<GoogleButton>Sign up with Google</GoogleButton>
		<div class="flex items-center gap-3">
			<Separator class="flex-1" />
			<span class="text-muted-foreground text-xs uppercase">or</span>
			<Separator class="flex-1" />
		</div>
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
					name="username"
					validators={{
						onChange: ({ value }) => usernameError(value),
						onBlur: ({ value }) => usernameError(value)
					}}
				>
					{#snippet children(field)}
						<Field.Field data-invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
							<Field.Label for="username">Username</Field.Label>
							<Input
								id="username"
								name={field.name}
								autocomplete="username"
								placeholder="snoo"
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
				<form.Field
					name="password"
					validators={{
						onChange: ({ value }) => passwordError(value),
						onBlur: ({ value }) => passwordError(value)
					}}
				>
					{#snippet children(field)}
						<Field.Field data-invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
							<Field.Label for="password">Password</Field.Label>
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
				<Button type="submit" class="w-full">Create account</Button>
			</Field.Group>
		</form>
	</Card.Content>
	<Card.Footer class="justify-center">
		<p class="text-muted-foreground text-sm">
			Already have an account?
			<a href="/login" class="text-foreground hover:no-underline underline underline-offset-4">Sign in</a>
		</p>
	</Card.Footer>
</Card.Root>