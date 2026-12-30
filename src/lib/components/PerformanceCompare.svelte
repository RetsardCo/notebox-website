<script lang="ts">
  import { Check, Cpu, Feather, HardDrive, ShieldCheck, Zap } from '@lucide/svelte';

  const PILLARS = [
    {
      icon: Feather,
      title: 'Lightweight',
      metric: '5.6 MB RAM',
      detail: 'Tauri 2 + Rust native core uses ~9.3× less idle memory than Windows 11 Notepad (52.1 MB).',
    },
    {
      icon: HardDrive,
      title: 'Portable',
      metric: 'Portable ZIP',
      detail: 'Run Notebox straight from a USB drive or folder with <portable_dir>\\vault and no registry clutter.',
    },
    {
      icon: ShieldCheck,
      title: 'Security',
      metric: 'AES-256-GCM',
      detail: 'Lock private notes locally with random 96-bit nonces — zero cloud sync, accounts, or telemetry.',
    },
    {
      icon: Zap,
      title: 'Fast',
      metric: 'SQLite FTS5',
      detail: 'Sub-millisecond full-text search across folders, tags, and checklists with instant Ctrl+K jump.',
    },
  ];

  const COMPARISON_ROWS = [
    {
      label: 'Idle Memory (Task Manager)',
      notebox: '5.6 MB',
      notepad: '52.1 MB',
      highlight: true,
    },
    {
      label: 'Idle CPU Usage',
      notebox: '0.1% CPU',
      notepad: '0.8% CPU',
      highlight: true,
    },
    {
      label: 'Portable Edition',
      notebox: 'Standalone Portable ZIP + Installed NSIS',
      notepad: 'System-tied Windows App',
      highlight: false,
    },
    {
      label: 'Note Encryption',
      notebox: 'Built-in AES-256-GCM passphrase lock',
      notepad: 'None',
      highlight: false,
    },
    {
      label: 'Vault Search',
      notebox: 'Indexed SQLite FTS5 (Ctrl+K across all notes)',
      notepad: 'Single-tab Ctrl+F only',
      highlight: false,
    },
    {
      label: 'Writing Format',
      notebox: 'Plain .md files, checklists, tables, 6 themes',
      notepad: 'Plain text & basic Markdown preview',
      highlight: false,
    },
  ];
</script>

<section
  id="compare"
  aria-labelledby="compare-heading"
  class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
>
  <div class="mx-auto max-w-2xl text-center">
    <p class="text-xs font-medium tracking-wide uppercase text-[var(--brand-text)]">
      Rust + Tauri 2 Efficiency
    </p>
    <h2
      id="compare-heading"
      class="mt-2 text-3xl font-bold tracking-[-0.025em] text-[var(--ink-1)] sm:text-4xl"
    >
      Lighter than Windows 11 Notepad.
    </h2>
    <p class="mt-3 text-[17px] leading-[1.5] text-[var(--ink-2)]">
      Built natively in Rust instead of heavy runtime shells — delivering full Markdown, encryption, and vault search at a fraction of Notepad’s footprint.
    </p>
  </div>

  <!-- Hero Benchmark Comparison -->
  <div class="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
    <article class="flex flex-col justify-between rounded-[24px] bg-[var(--page-surface-alt)] p-7 sm:p-8 lg:col-span-7">
      <div>
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h3 class="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-1)]">
            Memory Footprint
          </h3>
          <span class="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
            9.3× less RAM
          </span>
        </div>

        <div class="mt-6 space-y-5">
          <div>
            <div class="flex items-baseline justify-between text-sm">
              <span class="font-semibold text-[var(--ink-1)]">Notebox 1.0 (Rust)</span>
              <span class="font-mono font-bold text-[var(--brand-text)]">5.6 MB</span>
            </div>
            <div class="mt-2 h-3 w-full overflow-hidden rounded-full bg-[var(--page-surface)]">
              <div
                class="h-full rounded-full bg-[var(--brand)] transition-all duration-500"
                style="width: 10.75%;"
              ></div>
            </div>
          </div>

          <div>
            <div class="flex items-baseline justify-between text-sm">
              <span class="font-medium text-[var(--ink-2)]">Windows 11 Notepad.exe</span>
              <span class="font-mono font-medium text-[var(--ink-2)]">52.1 MB</span>
            </div>
            <div class="mt-2 h-3 w-full overflow-hidden rounded-full bg-[var(--page-surface)]">
              <div
                class="h-full rounded-full bg-[var(--ink-3)] opacity-45"
                style="width: 100%;"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Authentic Windows 11 Task Manager Capture -->
      <div class="mt-7 border-t border-[var(--hairline-subtle)] pt-5">
        <div class="inline-block max-w-full overflow-hidden rounded-xl border border-white/10 bg-[#182032] p-2 shadow-sm">
          <img
            src="/images/screenshots/task-manager-notepad-vs-notebox.png"
            alt="Windows 11 Task Manager showing Notepad.exe at 0.8% CPU and 52.1 MB RAM versus Notebox at 0.1% CPU and 5.6 MB RAM"
            width="443"
            height="55"
            loading="lazy"
            class="block h-auto max-w-full rounded"
          />
        </div>
        <p class="mt-2.5 text-xs text-[var(--ink-3)]">
          Captured in Windows 11 Task Manager: Notepad.exe (0.8% CPU, 52.1 MB) vs. Notebox (0.1% CPU, 5.6 MB).
        </p>
      </div>
    </article>

    <!-- 4 Native Pillars -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
      {#each PILLARS as pillar}
        {@const Icon = pillar.icon}
        <article class="flex flex-col justify-between rounded-[24px] bg-[var(--page-surface-alt)] p-6">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
                <Icon class="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span class="font-mono text-xs font-semibold whitespace-nowrap text-[var(--brand-text)]">
                {pillar.metric}
              </span>
            </div>
            <h3 class="mt-4 text-base font-semibold tracking-[-0.015em] text-[var(--ink-1)]">
              {pillar.title}
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-[var(--ink-2)]">
              {pillar.detail}
            </p>
          </div>
        </article>
      {/each}
    </div>
  </div>

  <!-- Clean Capability Comparison Table -->
  <div class="mt-6 overflow-hidden rounded-[24px] bg-[var(--page-surface-alt)] px-6 py-2 sm:px-8">
    <div class="hidden grid-cols-12 gap-4 border-b border-[var(--hairline-subtle)] py-4 text-xs font-semibold tracking-wide uppercase text-[var(--ink-3)] md:grid">
      <div class="col-span-4 flex items-center gap-1.5">
        <Cpu class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Capability</span>
      </div>
      <div class="col-span-4 text-[var(--brand-text)]">Notebox 1.0</div>
      <div class="col-span-4">Windows 11 Notepad</div>
    </div>

    <div>
      {#each COMPARISON_ROWS as row, idx}
        <div
          class="grid grid-cols-1 gap-2 py-4 md:grid-cols-12 md:items-center md:gap-4 {idx < COMPARISON_ROWS.length - 1
            ? 'border-b border-[var(--hairline-subtle)]'
            : ''}"
        >
          <div class="text-sm font-medium text-[var(--ink-1)] md:col-span-4">
            {row.label}
          </div>
          <div class="flex items-start gap-2 text-sm md:col-span-4 {row.highlight ? 'font-semibold text-[var(--brand-text)]' : 'font-medium text-[var(--ink-1)]'}">
            <Check class="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
            <span>{row.notebox}</span>
          </div>
          <div class="text-sm text-[var(--ink-2)] md:col-span-4">
            <span class="mr-1.5 text-xs font-medium text-[var(--ink-3)] md:hidden">Notepad:</span>
            {row.notepad}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
