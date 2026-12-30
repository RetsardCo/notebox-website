<script lang="ts">
  import { VAULT_LAYOUTS } from '$lib/data/notebox';

  let activeMode = $state<'installed' | 'portable'>('installed');
  const current = $derived(VAULT_LAYOUTS[activeMode]);
</script>

<section
  id="architecture"
  aria-labelledby="architecture-heading"
  class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
>
  <div class="mx-auto max-w-2xl text-center">
    <h2
      id="architecture-heading"
      class="text-3xl font-bold tracking-[-0.025em] text-[var(--ink-1)] sm:text-4xl"
    >
      Plain Markdown. Zero lock-in.
    </h2>
    <p class="mt-3 text-[17px] leading-[1.5] text-[var(--ink-2)]">
      Your notes live as ordinary <code class="font-mono text-sm text-[var(--ink-1)]">.md</code> files on disk. Choose Installed Mode or self-contained Portable Mode.
    </p>

    <div
      class="mt-7 inline-flex rounded-full bg-[var(--page-surface-alt)] p-1"
      role="tablist"
      aria-label="Deployment storage modes"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeMode === 'installed'}
        onclick={() => (activeMode = 'installed')}
        class="min-h-[38px] rounded-full px-5 py-1.5 text-xs font-medium transition-all {activeMode === 'installed'
          ? 'bg-[var(--page-surface)] text-[var(--ink-1)] shadow-sm'
          : 'text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
      >
        Installed Mode
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeMode === 'portable'}
        onclick={() => (activeMode = 'portable')}
        class="min-h-[38px] rounded-full px-5 py-1.5 text-xs font-medium transition-all {activeMode === 'portable'
          ? 'bg-[var(--page-surface)] text-[var(--ink-1)] shadow-sm'
          : 'text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
      >
        Portable Mode
      </button>
    </div>
  </div>

  <div class="mx-auto mt-8 max-w-3xl rounded-[24px] bg-[var(--page-surface-alt)] p-6 sm:p-8">
    <div class="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--hairline-subtle)]">
      <code class="font-mono text-xs font-semibold text-[var(--ink-1)]">{current.root}</code>
      <span class="text-xs font-medium text-[var(--ink-2)]">{current.label}</span>
    </div>

    <ul class="divide-y divide-[var(--hairline-subtle)]">
      {#each current.tree as entry}
        <li class="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <code class="font-mono text-[13px] font-medium text-[var(--ink-1)]">{entry.path}</code>
          <span class="text-xs text-[var(--ink-2)] sm:text-right">{entry.note}</span>
        </li>
      {/each}
    </ul>

    <p class="mt-4 pt-3 border-t border-[var(--hairline-subtle)] text-xs leading-relaxed text-[var(--ink-2)]">
      {current.summary}
    </p>
  </div>
</section>
