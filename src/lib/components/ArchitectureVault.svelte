<script lang="ts">
  import { FolderTree, HardDrive, Laptop, Usb } from '@lucide/svelte';
  import { VAULT_LAYOUTS } from '$lib/data/notebox';

  let activeMode = $state<'installed' | 'portable'>('installed');
  const current = $derived(VAULT_LAYOUTS[activeMode]);
</script>

<section
  id="architecture"
  aria-labelledby="architecture-heading"
  class="mx-auto max-w-6xl px-4 py-20 sm:px-6"
>
  <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
    <div class="lg:col-span-5">
      <p class="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--brand-text)]">
        Transparent Storage
      </p>
      <h2
        id="architecture-heading"
        class="mt-1.5 text-3xl font-bold tracking-tight text-[var(--ink-1)] sm:text-4xl"
      >
        Your notes stay readable without Notebox
      </h2>
      <p class="mt-3 text-base leading-relaxed text-[var(--ink-2)]">
        Every note is written as a plain <code class="font-mono text-sm">.md</code> file on disk. SQLite FTS5 indexing and session persistence live cleanly inside <code class="font-mono text-sm">.notebox/</code> — never locking your writing inside a proprietary database.
      </p>

      <div
        class="mt-6 inline-flex rounded-xl border border-[var(--hairline)] bg-[var(--page-surface)] p-1 shadow-[var(--shadow-card)]"
        role="tablist"
        aria-label="Deployment storage modes"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeMode === 'installed'}
          onclick={() => (activeMode = 'installed')}
          class="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors {activeMode === 'installed'
            ? 'bg-[var(--brand)] text-[var(--brand-on)]'
            : 'text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
        >
          <Laptop class="h-4 w-4" aria-hidden="true" />
          <span>Installed Mode</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeMode === 'portable'}
          onclick={() => (activeMode = 'portable')}
          class="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors {activeMode === 'portable'
            ? 'bg-[var(--brand)] text-[var(--brand-on)]'
            : 'text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
        >
          <Usb class="h-4 w-4" aria-hidden="true" />
          <span>Portable Mode</span>
        </button>
      </div>

      <p class="mt-4 text-sm leading-relaxed text-[var(--ink-2)]">
        {current.summary}
      </p>
    </div>

    <div class="lg:col-span-7">
      <div
        class="overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] shadow-[var(--shadow-card)]"
      >
        <div
          class="flex items-center justify-between border-b border-[var(--hairline)] bg-[var(--page-surface-alt)] px-5 py-3.5"
        >
          <div class="flex items-center gap-2">
            <FolderTree class="h-4 w-4 text-[var(--brand-text)]" aria-hidden="true" />
            <span class="font-mono text-xs font-semibold text-[var(--ink-1)]">{current.root}</span>
          </div>
          <span class="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--brand-text)]">
            {current.label}
          </span>
        </div>

        <ul class="divide-y divide-[var(--hairline-subtle)] px-5 py-2">
          {#each current.tree as entry}
            <li class="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div class="flex items-center gap-2.5">
                <HardDrive class="h-4 w-4 shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
                <code class="font-mono text-[13px] font-semibold text-[var(--ink-1)]">{entry.path}</code>
              </div>
              <span class="text-xs text-[var(--ink-2)] sm:text-right">{entry.note}</span>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
</section>
