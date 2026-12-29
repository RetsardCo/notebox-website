<script lang="ts">
  import { ArrowUpRight, Moon, Sun } from '@lucide/svelte';
  import { PALETTES, type PaletteMeta } from '$lib/data/notebox';
  import { demoStore } from '$lib/stores/demoStore.svelte';

  let selectedPalette = $state<PaletteMeta>(PALETTES[0]);

  function loadInSandbox(palette: PaletteMeta) {
    selectedPalette = palette;
    demoStore.setTheme(palette.id);
    demoStore.setCustomAccent(null);
    const el = document.getElementById('sandbox');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
</script>

<section id="themes" aria-labelledby="themes-heading" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
  <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
    <div class="max-w-2xl">
      <p class="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--brand-text)]">
        6 Built-In Palettes
      </p>
      <h2 id="themes-heading" class="mt-1.5 text-3xl font-bold tracking-tight text-[var(--ink-1)] sm:text-4xl">
        Three light, three dark — tuned for long writing sessions
      </h2>
    </div>
    <p class="max-w-sm text-sm text-[var(--ink-2)]">
      Inspect the real desktop captures below, or click any theme to load its live CSS token matrix into the sandbox above.
    </p>
  </div>

  <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
    <!-- Theme Selector Cards -->
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
      {#each PALETTES as palette}
        <button
          type="button"
          onclick={() => (selectedPalette = palette)}
          aria-pressed={selectedPalette.id === palette.id}
          class="flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all {selectedPalette.id === palette.id
            ? 'border-[var(--brand)] bg-[var(--brand-soft)] shadow-[var(--shadow-card)]'
            : 'border-[var(--hairline)] bg-[var(--page-surface)] hover:bg-[var(--page-surface-alt)]'}"
        >
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-sm font-bold text-[var(--ink-1)]">{palette.name}</span>
              <span
                class="inline-flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-2 py-0.5 text-[10px] font-semibold uppercase text-[var(--ink-2)]"
              >
                {#if palette.type === 'light'}
                  <Sun class="h-2.5 w-2.5" aria-hidden="true" />
                {:else}
                  <Moon class="h-2.5 w-2.5" aria-hidden="true" />
                {/if}
                <span>{palette.type}</span>
              </span>
            </div>
            <p class="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">{palette.description}</p>
          </div>

          <div class="flex shrink-0 items-center -space-x-1" aria-hidden="true">
            {#each palette.dots as dot}
              <span
                class="h-4 w-4 rounded-full border border-black/15"
                style="background-color: {dot};"
              ></span>
            {/each}
          </div>
        </button>
      {/each}
    </div>

    <!-- Real Desktop Capture Preview -->
    <div
      class="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-5 shadow-[var(--shadow-card)] lg:col-span-7"
    >
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div>
          <h3 class="text-lg font-bold text-[var(--ink-1)]">{selectedPalette.name} Theme</h3>
          <p class="text-xs text-[var(--ink-2)]">{selectedPalette.description}</p>
        </div>
        <button
          type="button"
          onclick={() => loadInSandbox(selectedPalette)}
          class="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--brand-on)] transition-colors hover:bg-[var(--brand-hover)]"
        >
          <span>Load in Live Sandbox</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div class="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)]">
        <img
          src={selectedPalette.screenshot}
          alt="Notebox desktop screenshot in {selectedPalette.name} theme"
          width="1280"
          height="800"
          loading="lazy"
          class="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
    </div>
  </div>
</section>
