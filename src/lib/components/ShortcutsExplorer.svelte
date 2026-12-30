<script lang="ts">
  import { Search } from '@lucide/svelte';
  import { KEYBOARD_SHORTCUTS } from '$lib/data/notebox';

  type CategoryFilter = 'All' | 'Workspace' | 'Editing' | 'Navigation';
  const CATEGORIES: CategoryFilter[] = ['All', 'Workspace', 'Editing', 'Navigation'];

  let category = $state<CategoryFilter>('All');
  let query = $state('');

  const filteredShortcuts = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return KEYBOARD_SHORTCUTS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q) {
        const text = `${item.action} ${item.keys.join(' ')} ${item.category}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  });
</script>

<section id="shortcuts" aria-labelledby="shortcuts-heading" class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
  <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div class="lg:max-w-md">
      <h2 id="shortcuts-heading" class="text-3xl font-bold tracking-[-0.025em] text-[var(--ink-1)] sm:text-4xl">
        Built for the keyboard.
      </h2>
      <p class="mt-2 text-[17px] text-[var(--ink-2)]">
        Every navigation, editing, and export action maps cleanly to familiar shortcuts.
      </p>
    </div>

    <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
      <div class="relative">
        <Search
          class="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-3)]"
          aria-hidden="true"
        />
        <label for="shortcut-filter" class="sr-only">Filter keyboard shortcuts</label>
        <input
          id="shortcut-filter"
          type="search"
          bind:value={query}
          placeholder="Filter shortcuts"
          class="h-10 w-full rounded-full bg-[var(--page-surface-alt)] pr-3.5 pl-9 text-xs text-[var(--ink-1)] placeholder:text-[var(--ink-3)] sm:w-44"
        />
      </div>

      <div
        class="inline-flex max-w-full flex-nowrap items-center overflow-x-auto whitespace-nowrap rounded-full bg-[var(--page-surface-alt)] p-1"
        role="group"
        aria-label="Filter shortcut category"
      >
        {#each CATEGORIES as cat}
          <button
            type="button"
            onclick={() => (category = cat)}
            aria-pressed={category === cat}
            class="min-h-[34px] shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-all focus-visible:outline-offset-[-2px] {category === cat
              ? 'bg-[var(--page-surface)] text-[var(--ink-1)] shadow-sm'
              : 'text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
          >
            {cat}
          </button>
        {/each}
      </div>
    </div>
  </div>

  <div class="mt-8 rounded-[24px] bg-[var(--page-surface-alt)] px-6 py-2 sm:px-8">
    {#if filteredShortcuts.length === 0}
      <p class="py-10 text-center text-sm text-[var(--ink-2)]">No shortcuts match "{query}".</p>
    {:else}
      <div class="grid grid-cols-1 gap-x-10 md:grid-cols-2">
        {#each filteredShortcuts as item, idx}
          <div
            class="flex items-center justify-between gap-4 py-3.5 {idx < filteredShortcuts.length - 1
              ? 'border-b border-[var(--hairline-subtle)]'
              : ''} {idx >= filteredShortcuts.length - 2 && filteredShortcuts.length % 2 === 0
              ? 'md:border-b-0'
              : ''} {idx === filteredShortcuts.length - 1 && filteredShortcuts.length % 2 === 1
              ? 'md:border-b-0'
              : ''}"
          >
            <span class="text-sm text-[var(--ink-1)]">{item.action}</span>
            <div class="flex shrink-0 items-center gap-1">
              {#each item.keys as key, i}
                {#if i > 0}
                  <span class="text-[11px] text-[var(--ink-3)]">+</span>
                {/if}
                <kbd
                  class="rounded-md border border-[var(--hairline)] bg-[var(--page-surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-1)]"
                >
                  {key}
                </kbd>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>
</section>
