<script lang="ts">
  import { Check, Copy, Download, ExternalLink, ShieldCheck, Terminal } from '@lucide/svelte';
  import { RELEASE_INFO } from '$lib/data/notebox';

  let copiedKey = $state<string | null>(null);
  let showChecksums = $state(false);

  const psVerifyCommand = `Get-FileHash .\\${RELEASE_INFO.installer.filename} -Algorithm SHA256`;

  async function copyValue(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      copiedKey = key;
      setTimeout(() => {
        if (copiedKey === key) copiedKey = null;
      }, 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  }
</script>

<section id="download" aria-labelledby="download-heading" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
  <div class="mx-auto max-w-2xl text-center">
    <p class="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--brand-text)]">
      Windows 10 (1809+) &amp; Windows 11 · x64
    </p>
    <h2 id="download-heading" class="mt-1.5 text-3xl font-bold tracking-tight text-[var(--ink-1)] sm:text-4xl">
      Download Notebox {RELEASE_INFO.version}
    </h2>
    <p class="mt-3 text-base leading-relaxed text-[var(--ink-2)]">
      Choose the per-user NSIS installer or the zero-install Portable ZIP. Free and MIT-licensed forever.
    </p>
  </div>

  <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
    <!-- Installer Card -->
    <article
      class="flex flex-col justify-between rounded-[22px] border border-[var(--brand)] bg-[var(--page-surface)] p-7 shadow-[var(--shadow-frame)]"
    >
      <div>
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-xl font-bold text-[var(--ink-1)]">{RELEASE_INFO.installer.name}</h3>
          <span
            class="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]"
          >
            {RELEASE_INFO.installer.badge}
          </span>
        </div>
        <p class="mt-2 text-sm text-[var(--ink-2)]">{RELEASE_INFO.installer.summary}</p>
        <ul class="mt-5 space-y-2.5 text-sm text-[var(--ink-2)]">
          {#each RELEASE_INFO.installer.bullets as bullet}
            <li class="flex items-start gap-2.5">
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          {/each}
        </ul>
      </div>

      <div class="mt-7">
        <a
          href={RELEASE_INFO.installer.url}
          class="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-[var(--brand-on)] transition-colors hover:bg-[var(--brand-hover)]"
        >
          <Download class="h-4.5 w-4.5" aria-hidden="true" />
          <span>Download {RELEASE_INFO.installer.filename}</span>
        </a>
      </div>
    </article>

    <!-- Portable Card -->
    <article
      class="flex flex-col justify-between rounded-[22px] border border-[var(--hairline)] bg-[var(--page-surface)] p-7 shadow-[var(--shadow-card)]"
    >
      <div>
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-xl font-bold text-[var(--ink-1)]">{RELEASE_INFO.portable.name}</h3>
          <span
            class="rounded-full border border-[var(--hairline)] bg-[var(--page-surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--ink-2)]"
          >
            {RELEASE_INFO.portable.badge}
          </span>
        </div>
        <p class="mt-2 text-sm text-[var(--ink-2)]">{RELEASE_INFO.portable.summary}</p>
        <ul class="mt-5 space-y-2.5 text-sm text-[var(--ink-2)]">
          {#each RELEASE_INFO.portable.bullets as bullet}
            <li class="flex items-start gap-2.5">
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          {/each}
        </ul>
      </div>

      <div class="mt-7">
        <a
          href={RELEASE_INFO.portable.url}
          class="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] px-5 py-3 text-sm font-semibold text-[var(--ink-1)] transition-colors hover:bg-[var(--brand-soft)]"
        >
          <Download class="h-4.5 w-4.5" aria-hidden="true" />
          <span>Download {RELEASE_INFO.portable.filename}</span>
        </a>
      </div>
    </article>
  </div>

  <!-- SHA-256 Verifier Drawer -->
  <div
    class="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--page-surface)] p-5 shadow-[var(--shadow-card)]"
  >
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <ShieldCheck class="h-5 w-5 text-[var(--success-text)]" aria-hidden="true" />
        <div>
          <h3 class="text-sm font-bold text-[var(--ink-1)]">Verify Integrity with SHA-256</h3>
          <p class="text-xs text-[var(--ink-2)]">
            Match your downloaded binary against the official <code class="font-mono">SHA256SUMS.txt</code> release hashes.
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <a
          href={RELEASE_INFO.checksumsUrl}
          class="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--hairline)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-2)] hover:text-[var(--ink-1)]"
        >
          <span>SHA256SUMS.txt</span>
          <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <button
          type="button"
          onclick={() => (showChecksums = !showChecksums)}
          aria-expanded={showChecksums}
          class="inline-flex min-h-[40px] items-center rounded-xl bg-[var(--page-surface-alt)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-1)] hover:bg-[var(--brand-soft)]"
        >
          {showChecksums ? 'Hide Checksums' : 'Show Checksums'}
        </button>
      </div>
    </div>

    {#if showChecksums}
      <div class="mt-4 space-y-3 border-t border-[var(--hairline-subtle)] pt-4">
        {#each [
          { id: 'exe', label: RELEASE_INFO.installer.filename, hash: RELEASE_INFO.installer.sha256 },
          { id: 'zip', label: RELEASE_INFO.portable.filename, hash: RELEASE_INFO.portable.sha256 },
        ] as row}
          <div
            class="flex flex-col gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0">
              <p class="text-xs font-semibold text-[var(--ink-1)]">{row.label}</p>
              <code class="block truncate font-mono text-xs text-[var(--ink-2)]">{row.hash}</code>
            </div>
            <button
              type="button"
              onclick={() => copyValue(row.id, row.hash)}
              class="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--page-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-1)]"
            >
              {#if copiedKey === row.id}
                <Check class="h-3.5 w-3.5 text-[var(--success-text)]" aria-hidden="true" />
                <span>Copied</span>
              {:else}
                <Copy class="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Hash</span>
              {/if}
            </button>
          </div>
        {/each}

        <div
          class="flex flex-col gap-2 rounded-xl border border-[var(--hairline)] bg-[var(--page-surface-alt)] p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex min-w-0 items-center gap-2">
            <Terminal class="h-4 w-4 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
            <code class="truncate font-mono text-xs text-[var(--ink-1)]">{psVerifyCommand}</code>
          </div>
          <button
            type="button"
            onclick={() => copyValue('ps', psVerifyCommand)}
            class="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--page-surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-1)]"
          >
            {#if copiedKey === 'ps'}
              <Check class="h-3.5 w-3.5 text-[var(--success-text)]" aria-hidden="true" />
              <span>Copied</span>
            {:else}
              <Copy class="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy PowerShell</span>
            {/if}
          </button>
        </div>
      </div>
    {/if}
  </div>
</section>
