<script lang="ts">
	import ShieldAlertIcon from '@lucide/svelte/icons/shield-alert';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>401 Unauthorized · reddit clone</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<Card.Title>401 — Unauthorized</Card.Title>
		<Card.Description>You need to sign in to view this page.</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<div class="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full">
			<ShieldAlertIcon class="size-6" />
		</div>
		<p class="text-muted-foreground text-sm">
			Your session may have expired or you don't have permission to access this resource.
		</p>
		<Button href="/login" class="w-full">Sign in</Button>
	</Card.Content>
	<Card.Footer class="justify-center">
		<p class="text-muted-foreground text-sm">
			<a href="/" class="text-foreground hover:no-underline underline underline-offset-4">Back to home</a>
		</p>
	</Card.Footer>
</Card.Root>