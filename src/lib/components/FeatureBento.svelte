<script lang="ts">
  import {
    Database,
    FileDown,
    Layers,
    Maximize2,
    Palette,
    Shield,
    SquareCheck,
    X,
  } from '@lucide/svelte';

  interface LightboxImage {
    src: string;
    title: string;
    caption: string;
  }

  let activeLightbox = $state<LightboxImage | null>(null);

  function openLightbox(img: LightboxImage) {
    activeLightbox = img;
  }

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

<section id="features" aria-labelledby="features-heading" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
  <div class="max-w-2xl">
    <p class="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--brand-text)]">
      Engineered for Focus
    </p>
    <h2 id="features-heading" class="mt-1.5 text-3xl font-bold tracking-tight text-[var(--ink-1)] sm:text-4xl">
      Desktop speed meets calm, tactile craft
    </h2>
    <p class="mt-3 text-base leading-relaxed text-[var(--ink-2)]">
      Built on Tauri 2 and Rust instead of Electron bloat — keeping memory low, search instant, and your files strictly yours.
    </p>
  </div>

  <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
    <!-- Bento 1: Three-Island Workspace -->
    <article
      class="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-6 shadow-[var(--shadow-card)] md:col-span-7"
    >
      <div>
        <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
          <Layers class="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 class="mt-4 text-xl font-bold tracking-tight text-[var(--ink-1)]">
          Three-Island Workspace &amp; Session Restore
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
          Collapsible and resizable Sidebar (<code class="font-mono text-xs">200–380px</code>), Note List (<code class="font-mono text-xs">240–480px</code>), and Editor (<code class="font-mono text-xs">&ge;360px</code>) framed by <code class="font-mono text-xs">10px</code> gutters, multi-tab cycling, and automatic session persistence.
        </p>
      </div>

      <button
        type="button"
        onclick={() =>
          openLightbox({
            src: '/images/screenshots/workspace-warm-paper.png',
            title: 'Three-Island Workspace — Warm Paper',
            caption: 'Actual Notebox v1.0.0 Windows desktop capture showing Sidebar, Note List, and TipTap 3 Editor.',
          })}
        class="group relative mt-6 overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] text-left"
      >
        <img
          src="/images/screenshots/workspace-warm-paper.png"
          alt="Notebox three-island desktop workspace in Warm Paper theme"
          width="1280"
          height="800"
          loading="lazy"
          class="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span
          class="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white"
        >
          <Maximize2 class="h-3 w-3" aria-hidden="true" />
          <span>Inspect screenshot</span>
        </span>
      </button>
    </article>

    <!-- Bento 2: TipTap 3 Rich Markdown + Find & Replace -->
    <article
      class="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-6 shadow-[var(--shadow-card)] md:col-span-5"
    >
      <div>
        <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
          <SquareCheck class="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 class="mt-4 text-xl font-bold tracking-tight text-[var(--ink-1)]">
          TipTap 3 Markdown &amp; Find/Replace
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
          Interactive checklists, editable tables, syntax-ready code fences, word-wrap toggle, <code class="font-mono text-xs">10%–500%</code> zoom math, and <code class="font-mono text-xs">Ctrl+F / Ctrl+H</code> Find and Replace.
        </p>
      </div>

      <button
        type="button"
        onclick={() =>
          openLightbox({
            src: '/images/screenshots/find-replace.png',
            title: 'In-Note Find & Replace',
            caption: 'Find and Replace bar inside the Notebox editor with match highlighting and word-count status.',
          })}
        class="group relative mt-6 overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] text-left"
      >
        <img
          src="/images/screenshots/find-replace.png"
          alt="Notebox Find and Replace bar inside the editor"
          width="1280"
          height="800"
          loading="lazy"
          class="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span
          class="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white"
        >
          <Maximize2 class="h-3 w-3" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </button>
    </article>

    <!-- Bento 3: SQLite FTS5 Search & Local Image Assets -->
    <article
      class="rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-6 shadow-[var(--shadow-card)] md:col-span-4"
    >
      <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
        <Database class="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 class="mt-4 text-lg font-bold tracking-tight text-[var(--ink-1)]">
        SQLite FTS5 Search &amp; Assets
      </h3>
      <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
        Query thousands of notes in milliseconds via <code class="font-mono text-xs">.notebox/notebox.db</code>. Pasted and dropped images copy cleanly into <code class="font-mono text-xs">.assets/images/</code> beside your vault.
      </p>
    </article>

    <!-- Bento 4: AES-256-GCM Encrypted Notes -->
    <article
      class="rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-6 shadow-[var(--shadow-card)] md:col-span-4"
    >
      <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
        <Shield class="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 class="mt-4 text-lg font-bold tracking-tight text-[var(--ink-1)]">
        AES-256-GCM Note Locking
      </h3>
      <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
        Lock sensitive notes with a passphrase encrypted via Rust <code class="font-mono text-xs">aes-gcm</code> and fresh 96-bit random nonces (<code class="font-mono text-xs">OsRng</code>), plus soft-delete Trash with Undo/Restore.
      </p>
    </article>

    <!-- Bento 5: Export & Portable Mode -->
    <article
      class="rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-6 shadow-[var(--shadow-card)] md:col-span-4"
    >
      <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
        <FileDown class="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 class="mt-4 text-lg font-bold tracking-tight text-[var(--ink-1)]">
        Multi-Format Export &amp; Print
      </h3>
      <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
        Export any note to <code class="font-mono text-xs">.md</code>, <code class="font-mono text-xs">.txt</code>, self-contained <code class="font-mono text-xs">.html</code>, or Print/PDF via <code class="font-mono text-xs">Ctrl+P</code> with zero vendor lock-in.
      </p>
    </article>

    <!-- Bento 6: Custom UI Colors + WCAG Contrast Engine -->
    <article
      class="flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--page-surface)] p-6 shadow-[var(--shadow-card)] md:col-span-12 lg:flex-row lg:items-center"
    >
      <div class="lg:max-w-md">
        <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
          <Palette class="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 class="mt-4 text-xl font-bold tracking-tight text-[var(--ink-1)]">
          Custom UI Colors with Live WCAG Contrast Checks
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
          Pick Simple accent presets or dial in per-surface hex/RGB values in Advanced mode. Notebox validates contrast ratios in real time so custom palettes never sacrifice readability.
        </p>
      </div>

      <button
        type="button"
        onclick={() =>
          openLightbox({
            src: '/images/screenshots/custom-ui-colors.png',
            title: 'Custom UI Colors Panel',
            caption: 'Notebox Settings showing Simple and Advanced Custom UI Colors with live contrast validation.',
          })}
        class="group relative flex-1 overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] text-left"
      >
        <img
          src="/images/screenshots/custom-ui-colors.png"
          alt="Notebox Custom UI Colors settings panel"
          width="1280"
          height="760"
          loading="lazy"
          class="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span
          class="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white"
        >
          <Maximize2 class="h-3 w-3" aria-hidden="true" />
          <span>Inspect Custom UI Colors</span>
        </span>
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
      class="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[var(--page-surface)] shadow-2xl"
    >
      <div class="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-3.5">
        <div>
          <h3 class="text-sm font-bold text-[var(--ink-1)]">{activeLightbox.title}</h3>
          <p class="text-xs text-[var(--ink-2)]">{activeLightbox.caption}</p>
        </div>
        <button
          type="button"
          onclick={closeLightbox}
          aria-label="Close screenshot preview"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] text-[var(--ink-1)] hover:opacity-80"
        >
          <X class="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      </div>
      <div class="bg-black/20 p-3 sm:p-5">
        <img
          src={activeLightbox.src}
          alt={activeLightbox.title}
          class="max-h-[75vh] w-full rounded-xl object-contain"
        />
      </div>
    </div>
  </div>
{/if}
