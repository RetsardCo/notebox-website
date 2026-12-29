<script lang="ts">
  import { ArrowDown, Download, ShieldCheck, HardDrive, Sparkles } from '@lucide/svelte';
  import { RELEASE_INFO } from '$lib/data/notebox';
</script>

<section
  id="top"
  class="relative mx-auto max-w-6xl px-4 pt-28 pb-12 sm:px-6 sm:pt-34 sm:pb-16"
>
  <div class="mx-auto max-w-3xl text-center">
    <!-- Zone 1: Identity & Platform Pill -->
    <div
      class="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-2)] shadow-[var(--shadow-card)]"
    >
      <span class="font-semibold text-[var(--brand-text)]">{RELEASE_INFO.version}</span>
      <span aria-hidden="true" class="text-[var(--ink-3)]">·</span>
      <span>Windows 10 &amp; 11 (x64)</span>
      <span aria-hidden="true" class="text-[var(--ink-3)]">·</span>
      <span>MIT Open Source</span>
    </div>

    <!-- Zone 2: Value Proposition -->
    <h1
      class="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[var(--ink-1)]"
    >
      Focused local-first writing, crafted like a native workspace.
    </h1>

    <p
      class="mx-auto mt-5 max-w-2xl text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.6] text-[var(--ink-2)]"
    >
      Notebox stores plain <code class="rounded bg-[var(--page-surface-alt)] px-1.5 py-0.5 font-mono text-[0.9em] text-[var(--ink-1)]">.md</code> files
      directly on your machine—paired with instant SQLite FTS5 search, a three-island TipTap 3 editor,
      6 curated themes, and AES-256-GCM note encryption.
    </p>

    <ul
      class="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[var(--ink-2)]"
      aria-label="Core guarantees"
    >
      <li
        class="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-3 py-1.5"
      >
        <HardDrive class="h-3.5 w-3.5 text-[var(--brand-text)]" aria-hidden="true" />
        <span>Zero Cloud &amp; No Account</span>
      </li>
      <li
        class="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-3 py-1.5"
      >
        <ShieldCheck class="h-3.5 w-3.5 text-[var(--brand-text)]" aria-hidden="true" />
        <span>AES-256-GCM Locked Notes</span>
      </li>
      <li
        class="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-3 py-1.5"
      >
        <Sparkles class="h-3.5 w-3.5 text-[var(--brand-text)]" aria-hidden="true" />
        <span>Installer &amp; Portable ZIP</span>
      </li>
    </ul>

    <!-- Zone 3: Single Primary CTA + Secondary Explore Action -->
    <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a
        href="#download"
        class="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--brand)] px-6 py-3 text-[15px] font-semibold text-[var(--brand-on)] shadow-[var(--shadow-card)] transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:w-auto"
      >
        <Download class="h-4.5 w-4.5" aria-hidden="true" />
        <span>Download for Windows</span>
      </a>
      <a
        href="#sandbox"
        class="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--page-surface)] px-5 py-3 text-[15px] font-medium text-[var(--ink-1)] transition-colors hover:bg-[var(--page-surface-alt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:w-auto"
      >
        <span>Try Interactive Sandbox</span>
        <ArrowDown class="h-4 w-4 text-[var(--ink-2)]" aria-hidden="true" />
      </a>
    </div>
  </div>
</section>
