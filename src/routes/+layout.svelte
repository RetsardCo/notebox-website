<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
</script>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-[var(--brand)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--brand-on)] focus:shadow-lg"
>
  Skip to content
</a>

{@render children()}
