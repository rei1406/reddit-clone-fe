<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="bg-muted/30 flex min-h-svh flex-col items-center justify-center gap-6 p-6">
	<a href="/" class="text-lg font-semibold tracking-tight">reddit clone</a>
	<div class="w-full max-w-sm">
		{@render children()}
	</div>
</div>