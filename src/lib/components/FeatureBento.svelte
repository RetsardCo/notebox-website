<script lang="ts">
  import { X } from '@lucide/svelte';

  interface LightboxImage {
    src: string;
    title: string;
    caption: string;
  }

  let activeLightbox = $state<LightboxImage | null>(null);

  function closeLightbox() {
    activeLightbox = null;
  }

  function handleWindowKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && activeLightbox) {
      closeLightbox();
    }
  }
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<section id="features" aria-labelledby="features-heading" class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
  <div class="max-w-2xl">
    <h2 id="features-heading" class="text-3xl font-bold tracking-[-0.025em] text-[var(--ink-1)] sm:text-4xl">
      Built for focus. Quiet by design.
    </h2>
    <p class="mt-3 text-[17px] leading-[1.5] text-[var(--ink-2)]">
      Native Tauri 2 and Rust speed underneath a calm three-island workspace that stays out of your way.
    </p>
  </div>

  <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
    <!-- Tile 1: Three-Island Workspace -->
    <article class="flex flex-col justify-between overflow-hidden rounded-[24px] bg-[var(--page-surface-alt)] p-7 sm:p-9 md:col-span-7">
      <div>
        <h3 class="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-1)]">
          Three-Island Workspace
        </h3>
        <p class="mt-2 text-[15px] leading-[1.55] text-[var(--ink-2)]">
          Resizable Sidebar, Note List, and Editor separated by clean 10px gutters, with multi-tab cycling and automatic session restore.
        </p>
      </div>

      <button
        type="button"
        onclick={() =>
          (activeLightbox = {
            src: '/images/screenshots/workspace-warm-paper.png',
            title: 'Three-Island Workspace',
            caption: 'Notebox v1.0.0 desktop capture in Warm Paper.',
          })}
        class="mt-7 overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--page-surface)] text-left transition-transform duration-300 hover:scale-[1.01]"
        aria-label="Enlarge Three-Island Workspace screenshot"
      >
        <img
          src="/images/screenshots/workspace-warm-paper.png"
          alt="Notebox three-island desktop workspace"
          width="1200"
          height="800"
          loading="lazy"
          class="block h-auto w-full"
        />
      </button>
    </article>

    <!-- Tile 2: Find & Replace + TipTap 3 -->
    <article class="flex flex-col justify-between overflow-hidden rounded-[24px] bg-[var(--page-surface-alt)] p-7 sm:p-9 md:col-span-5">
      <div>
        <h3 class="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-1)]">
          Rich Markdown, Find &amp; Export
        </h3>
        <p class="mt-2 text-[15px] leading-[1.55] text-[var(--ink-2)]">
          Interactive checklists, tables, 10%–500% zoom, instant <code class="font-mono text-xs text-[var(--ink-1)]">Ctrl+F</code> Find and Replace, and export to Markdown, HTML, or PDF.
        </p>
      </div>

      <button
        type="button"
        onclick={() =>
          (activeLightbox = {
            src: '/images/screenshots/rich-markdown-find-export.png',
            title: 'Rich Markdown, Find & Export',
            caption: 'Close-up of the editor with the Find & Replace bar and export options for Markdown, HTML, and PDF.',
          })}
        class="mt-7 overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--page-surface)] text-left transition-transform duration-300 hover:scale-[1.01]"
        aria-label="Enlarge Rich Markdown, Find and Export image"
      >
        <img
          src="/images/screenshots/rich-markdown-find-export.png"
          alt="Find and Replace bar above a rich Markdown checklist and table, with export options for Markdown, HTML, and PDF"
          width="1200"
          height="800"
          loading="lazy"
          class="block h-auto w-full"
        />
      </button>
    </article>

    <!-- Tile 3: Custom UI Colors -->
    <article
      class="flex flex-col justify-between gap-8 overflow-hidden rounded-[24px] bg-[var(--page-surface-alt)] p-7 sm:p-9 md:col-span-12 lg:flex-row lg:items-center"
    >
      <div class="lg:max-w-sm">
        <h3 class="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-1)]">
          Contrast-checked Custom Colors
        </h3>
        <p class="mt-2.5 text-[15px] leading-[1.55] text-[var(--ink-2)]">
          Customize accents or individual UI surfaces while Notebox checks WCAG contrast ratios automatically so text stays legible.
        </p>
      </div>

      <button
        type="button"
        onclick={() =>
          (activeLightbox = {
            src: '/images/screenshots/custom-ui-colors.png',
            title: 'Custom UI Colors',
            caption: 'Simple and Advanced color customization with live WCAG contrast validation.',
          })}
        class="flex-1 overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--page-surface)] text-left transition-transform duration-300 hover:scale-[1.01]"
        aria-label="Enlarge Custom UI Colors screenshot"
      >
        <img
          src="/images/screenshots/custom-ui-colors.png"
          alt="Notebox Custom UI Colors settings panel"
          width="1200"
          height="800"
          loading="lazy"
          class="block h-auto w-full"
        />
      </button>
    </article>
  </div>
</section>

{#if activeLightbox}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    aria-label={activeLightbox.title}
  >
    <div
      class="relative w-full max-w-5xl overflow-hidden rounded-[22px] border border-white/15 bg-[var(--page-surface)] shadow-2xl"
    >
      <div class="flex items-center justify-between border-b border-[var(--hairline-subtle)] px-6 py-4">
        <div>
          <h3 class="text-sm font-semibold text-[var(--ink-1)]">{activeLightbox.title}</h3>
          <p class="text-xs text-[var(--ink-2)]">{activeLightbox.caption}</p>
        </div>
        <button
          type="button"
          onclick={closeLightbox}
          aria-label="Close screenshot preview"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--page-surface-alt)] text-[var(--ink-1)] hover:opacity-80"
        >
          <X class="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>
      <div class="bg-black/20 p-3 sm:p-6">
        <img
          src={activeLightbox.src}
          alt={activeLightbox.title}
          class="max-h-[75vh] w-full rounded-xl object-contain"
        />
      </div>
    </div>
  </div>
{/if}
