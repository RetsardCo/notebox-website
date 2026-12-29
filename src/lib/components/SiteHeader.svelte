<script lang="ts">
  import { Download, Menu, X } from '@lucide/svelte';
  import { RELEASE_INFO } from '$lib/data/notebox';

  const NAV_LINKS = [
    { href: '#sandbox', label: 'Sandbox' },
    { href: '#features', label: 'Features' },
    { href: '#themes', label: 'Themes' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#shortcuts', label: 'Shortcuts' },
  ];

  let mobileOpen = $state(false);

  function closeMobile() {
    mobileOpen = false;
  }
</script>

<header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
  <div
    class="liquid-glass mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3.5 shadow-[var(--shadow-card)] sm:px-5"
  >
    <a
      href="#top"
      class="flex min-h-[44px] items-center gap-2.5 rounded-xl px-1.5 text-[var(--ink-1)] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
    >
      <img
        src="/images/notebox-icon.png"
        alt="Notebox logo"
        width="28"
        height="28"
        class="h-7 w-7 rounded-lg object-contain"
      />
      <span class="text-[15px] font-bold tracking-tight">Notebox</span>
      <span
        class="hidden rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-2)] sm:inline-flex"
      >
        {RELEASE_INFO.version}
      </span>
    </a>

    <nav aria-label="Primary" class="hidden items-center gap-1 md:flex">
      {#each NAV_LINKS as item}
        <a
          href={item.href}
          class="rounded-lg px-3 py-2 text-[13.5px] font-medium text-[var(--ink-2)] transition-colors hover:bg-[var(--brand-soft)] hover:text-[var(--ink-1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
        >
          {item.label}
        </a>
      {/each}
    </nav>

    <div class="flex items-center gap-2">
      <a
        href={RELEASE_INFO.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Notebox on GitHub"
        class="hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--page-surface)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink-1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:inline-flex"
      >
        <svg viewBox="0 0 24 24" class="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path
            d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.57 7.18 9.96.52.1.72-.22.72-.5v-1.92c-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.44.22 2.5.11 2.77.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.32.72.97.72 1.96v2.9c0 .28.19.6.72.5A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z"
          />
        </svg>
      </a>

      <a
        href="#download"
        class="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2 text-[13.5px] font-semibold text-[var(--brand-on)] transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
      >
        <Download class="h-4 w-4" aria-hidden="true" />
        <span>Download</span>
      </a>

      <button
        type="button"
        class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--page-surface)] text-[var(--ink-1)] md:hidden"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
      class="liquid-glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-3 shadow-[var(--shadow-frame)] md:hidden"
    >
      {#each NAV_LINKS as item}
        <a
          href={item.href}
          onclick={closeMobile}
          class="flex min-h-[44px] items-center rounded-xl px-3.5 text-[15px] font-medium text-[var(--ink-1)] transition-colors hover:bg-[var(--brand-soft)]"
        >
          {item.label}
        </a>
      {/each}
      <a
        href={RELEASE_INFO.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        onclick={closeMobile}
        class="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-[15px] font-medium text-[var(--ink-2)] hover:bg-[var(--brand-soft)]"
      >
        <span>GitHub Repository</span>
        <span class="font-mono text-xs">{RELEASE_INFO.version}</span>
      </a>
    </nav>
  {/if}
</header>
