<script lang="ts">
	import MailCheckIcon from '@lucide/svelte/icons/mail-check';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>Verify email · reddit clone</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<Card.Title>Check your email</Card.Title>
		<Card.Description>
			We sent a verification link to your email address. Click the link to activate your account.
		</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<div class="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full">
			<MailCheckIcon class="size-6" />
		</div>
		<p class="text-muted-foreground text-sm">
			Didn't get the email? Check your spam folder or request another one.
		</p>
		<!-- shortcut: resend is presentational, wire it to the Rust API when it exists -->
		<Button variant="outline" class="w-full" onclick={() => {}}>Resend verification email</Button>
	</Card.Content>
	<Card.Footer class="justify-center">
		<p class="text-muted-foreground text-sm">
			<a href="/login" class="text-foreground hover:no-underline underline underline-offset-4">Back to sign in</a>
		</p>
	</Card.Footer>
</Card.Root>