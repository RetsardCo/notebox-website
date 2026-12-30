<script lang="ts">
  import { Menu, X } from '@lucide/svelte';
  import { PALETTES, RELEASE_INFO } from '$lib/data/notebox';
  import { demoStore } from '$lib/stores/demoStore.svelte';

  const NAV_LINKS = [
    { href: '#sandbox', label: 'Workspace' },
    { href: '#features', label: 'Features' },
    { href: '#compare', label: 'Compare' },
    { href: '#themes', label: 'Themes' },
    { href: '#architecture', label: 'Privacy' },
    { href: '#shortcuts', label: 'Shortcuts' },
  ];

  let mobileOpen = $state(false);
  const currentPalette = $derived(PALETTES.find((p) => p.id === demoStore.theme) ?? PALETTES[0]);

  function closeMobile() {
    mobileOpen = false;
  }
</script>

<header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
  <div
    class="liquid-glass mx-auto flex h-[54px] max-w-5xl items-center justify-between rounded-full border border-[var(--hairline)] px-3.5 shadow-[var(--shadow-card)] sm:px-4"
  >
    <a
      href="#top"
      class="flex min-h-[40px] items-center gap-2 rounded-full px-1.5 text-[var(--ink-1)] transition-opacity hover:opacity-75"
    >
      <img
        src="/images/notebox-icon.png"
        alt="Notebox"
        width="22"
        height="22"
        class="h-5.5 w-5.5 rounded-[6px] object-contain"
      />
      <span class="text-[15px] font-semibold tracking-[-0.015em]">Notebox</span>
    </a>

    <nav aria-label="Primary" class="hidden items-center gap-1 md:flex">
      {#each NAV_LINKS as item}
        <a
          href={item.href}
          class="rounded-full px-3 py-1.5 text-xs font-medium tracking-[-0.005em] text-[var(--ink-2)] transition-colors hover:bg-[var(--brand-soft)] hover:text-[var(--ink-1)]"
        >
          {item.label}
        </a>
      {/each}
    </nav>

    <div class="flex items-center gap-1.5 sm:gap-2">
      <a
        href="#themes"
        class="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--ink-2)] transition-colors hover:bg-[var(--brand-soft)] hover:text-[var(--ink-1)] sm:inline-flex"
        title="Active website & Notebox theme: {currentPalette.name}"
      >
        <span
          class="h-2.5 w-2.5 rounded-full border border-black/15"
          style="background-color: {currentPalette.accent};"
          aria-hidden="true"
        ></span>
        <span>{currentPalette.name}</span>
      </a>

      <a
        href="#download"
        class="inline-flex min-h-[34px] items-center rounded-full bg-[var(--brand)] px-4 py-1.5 text-xs font-medium text-[var(--brand-on)] transition-colors hover:bg-[var(--brand-hover)]"
      >
        Download
      </a>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-1)] transition-colors hover:bg-[var(--brand-soft)] md:hidden"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        onclick={() => (mobileOpen = !mobileOpen)}
      >
        {#if mobileOpen}
          <X class="h-5 w-5" aria-hidden="true" />
        {:else}
          <Menu class="h-5 w-5" aria-hidden="true" />
        {/if}
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <nav
      aria-label="Mobile navigation"
      class="liquid-glass mx-auto mt-2 max-w-5xl rounded-2xl border border-[var(--hairline)] px-4 py-2.5 shadow-[var(--shadow-frame)] md:hidden"
    >
      <div class="flex flex-col">
        {#each NAV_LINKS as item}
          <a
            href={item.href}
            onclick={closeMobile}
            class="flex min-h-[44px] items-center border-b border-[var(--hairline-subtle)] text-[15px] font-medium text-[var(--ink-1)]"
          >
            {item.label}
          </a>
        {/each}
        <a
          href={RELEASE_INFO.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onclick={closeMobile}
          class="flex min-h-[44px] items-center text-[15px] font-medium text-[var(--ink-2)]"
        >
          GitHub
        </a>
      </div>
    </nav>
  {/if}
</header>
