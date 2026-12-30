<script lang="ts">
  import { ChevronRight } from '@lucide/svelte';
  import { PALETTES, type PaletteMeta } from '$lib/data/notebox';
  import { demoStore } from '$lib/stores/demoStore.svelte';

  const activePalette = $derived(PALETTES.find((p) => p.id === demoStore.theme) ?? PALETTES[0]);

  function selectFinish(palette: PaletteMeta) {
    demoStore.setTheme(palette.id);
    demoStore.setCustomAccent(null);
  }
</script>

<section aria-labelledby="themes-heading" class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
  <div id="themes" class="mx-auto max-w-2xl scroll-mt-6 text-center">
    <h2 id="themes-heading" class="text-3xl font-bold tracking-[-0.025em] text-[var(--ink-1)] sm:text-4xl">
      Six finishes. One adapts to the page.
    </h2>
    <p class="mt-3 text-[17px] leading-[1.5] text-[var(--ink-2)]">
      Selecting a finish updates the live desktop workspace and shifts this entire website’s palette to match.
    </p>
  </div>

  <!-- Apple Finish Picker Stage -->
  <div class="mt-8">
    <div
      class="overflow-hidden rounded-[22px] border border-[var(--hairline)] bg-[var(--page-surface)] shadow-[var(--shadow-frame)]"
    >
      <img
        src={activePalette.screenshot}
        alt="Notebox desktop screenshot in {activePalette.name} theme"
        width="1366"
        height="768"
        loading="lazy"
        class="block h-auto w-full"
      />
    </div>

    <div class="mt-6 flex flex-col items-center">
      <div class="flex flex-wrap items-center justify-center gap-4 sm:gap-7" role="group" aria-label="Notebox theme finishes">
        {#each PALETTES as palette}
          <button
            type="button"
            onclick={() => selectFinish(palette)}
            aria-pressed={demoStore.theme === palette.id}
            class="group flex min-h-[44px] flex-col items-center gap-2 px-1.5"
          >
            <span
              class="flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:scale-105 {demoStore.theme === palette.id
                ? 'ring-2 ring-[var(--brand)] ring-offset-2 ring-offset-[var(--page-bg)]'
                : 'ring-1 ring-[var(--hairline)]'}"
              style="background-color: {palette.bg};"
            >
              <span
                class="h-3.5 w-3.5 rounded-full"
                style="background-color: {palette.accent};"
                aria-hidden="true"
              ></span>
            </span>
            <span
              class="text-xs font-medium {demoStore.theme === palette.id
                ? 'text-[var(--ink-1)]'
                : 'text-[var(--ink-2)]'}"
            >
              {palette.name}
            </span>
          </button>
        {/each}
      </div>

      <p class="mt-4 text-center text-sm text-[var(--ink-2)]">
        <span class="font-semibold text-[var(--ink-1)]">{activePalette.name}</span> — {activePalette.description}
      </p>

      <a
        href="#sandbox"
        class="mt-2 inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[var(--brand-text)] transition-opacity hover:opacity-80"
      >
        <span>Edit in interactive workspace</span>
        <ChevronRight class="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </div>
</section>
