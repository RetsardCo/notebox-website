<script lang="ts">
  import { ChevronRight } from '@lucide/svelte';
  import { PALETTES } from '$lib/data/notebox';
  import { demoStore } from '$lib/stores/demoStore.svelte';

  const activePalette = $derived(PALETTES.find((p) => p.id === demoStore.theme) ?? PALETTES[0]);
</script>

<section id="top" class="mx-auto max-w-5xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
  <div class="mx-auto max-w-3xl text-center">
    <p class="text-sm font-medium tracking-[-0.01em] text-[var(--ink-2)]">
      Notebox 1.0 for Windows
    </p>

    <h1
      class="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] font-bold tracking-[-0.035em] text-[var(--ink-1)]"
    >
      Your ideas. On your disk.
    </h1>

    <p
      class="mx-auto mt-5 max-w-xl text-[18px] leading-[1.48] font-normal tracking-[-0.012em] text-[var(--ink-2)] sm:text-[21px]"
    >
      A local-first Markdown workspace with instant search, six adaptive themes, and AES-256-GCM privacy.
    </p>

    <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
      <a
        href="#download"
        class="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--brand)] px-6 py-2.5 text-[15px] font-medium text-[var(--brand-on)] transition-colors hover:bg-[var(--brand-hover)]"
      >
        Download for Windows
      </a>
      <a
        href="#sandbox"
        class="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-medium text-[var(--brand-text)] transition-opacity hover:opacity-80"
      >
        <span>Try the live workspace</span>
        <ChevronRight class="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </div>

  <!-- Studio Product Stage synced to active Notebox theme -->
  <div class="mt-12 sm:mt-14">
    <div
      class="overflow-hidden rounded-[22px] border border-[var(--hairline)] bg-[var(--page-surface)] shadow-[var(--shadow-frame)]"
    >
      <img
        src={activePalette.screenshot}
        alt="Notebox desktop workspace in {activePalette.name} theme"
        width="1366"
        height="768"
        class="block h-auto w-full"
      />
    </div>

    <!-- Minimal Finish Selector -->
    <div class="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="group" aria-label="Choose website and app theme">
      {#each PALETTES as palette}
        <button
          type="button"
          onclick={() => demoStore.setTheme(palette.id)}
          aria-pressed={demoStore.theme === palette.id}
          class="inline-flex min-h-[38px] items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors {demoStore.theme === palette.id
            ? 'bg-[var(--page-surface-alt)] text-[var(--ink-1)] ring-1 ring-[var(--hairline)]'
            : 'text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
        >
          <span
            class="h-3 w-3 rounded-full border border-black/15"
            style="background-color: {palette.accent};"
            aria-hidden="true"
          ></span>
          <span>{palette.name}</span>
        </button>
      {/each}
    </div>
  </div>
</section>
