<script lang="ts">
  import { Keyboard, Search } from '@lucide/svelte';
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

<section id="shortcuts" aria-labelledby="shortcuts-heading" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
  <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p class="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--brand-text)]">
        Keyboard-First Flow
      </p>
      <h2 id="shortcuts-heading" class="mt-1.5 text-3xl font-bold tracking-tight text-[var(--ink-1)] sm:text-4xl">
        Every core action under your fingertips
      </h2>
    </div>

    <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center">
      <div class="relative">
        <Search
          class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-3)]"
          aria-hidden="true"
        />
        <label for="shortcut-filter" class="sr-only">Filter keyboard shortcuts</label>
        <input
          id="shortcut-filter"
          type="search"
          bind:value={query}
          placeholder="Filter shortcuts..."
          class="h-11 w-full rounded-xl border border-[var(--hairline)] bg-[var(--page-surface)] pr-3 pl-9 text-sm text-[var(--ink-1)] placeholder:text-[var(--ink-3)] focus:border-[var(--brand)] focus:outline-none sm:w-56"
        />
      </div>

      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter shortcut category">
        {#each CATEGORIES as cat}
          <button
            type="button"
            onclick={() => (category = cat)}
            aria-pressed={category === cat}
            class="min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors {category === cat
              ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]'
              : 'border-[var(--hairline)] bg-[var(--page-surface)] text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
          >
            {cat}
          </button>
        {/each}
      </div>
    </div>
  </div>

  <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {#if filteredShortcuts.length === 0}
      <div
        class="col-span-full rounded-2xl border border-dashed border-[var(--hairline)] bg-[var(--page-surface)] p-8 text-center"
      >
        <Keyboard class="mx-auto h-7 w-7 text-[var(--ink-3)]" aria-hidden="true" />
        <p class="mt-2 text-sm font-medium text-[var(--ink-2)]">No shortcuts match "{query}".</p>
      </div>
    {:else}
      {#each filteredShortcuts as item}
        <div
          class="flex items-center justify-between gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--page-surface)] px-4 py-3.5 shadow-[var(--shadow-card)]"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium text-[var(--ink-1)]">{item.action}</p>
            <p class="mt-0.5 text-[11px] font-medium text-[var(--ink-3)]">{item.category}</p>
          </div>
          <div class="flex shrink-0 items-center gap-1">
            {#each item.keys as key, i}
              {#if i > 0}
                <span class="text-[11px] text-[var(--ink-3)]">+</span>
              {/if}
              <kbd
                class="rounded-lg border border-[var(--hairline)] bg-[var(--page-surface-alt)] px-2 py-1 font-mono text-[11px] font-semibold text-[var(--ink-1)]"
              >
                {key}
              </kbd>
            {/each}
          </div>
        </div>
      {/each}
    {/if}
  </div>
</section>
