<script lang="ts">
  import { Check, ChevronRight, Copy } from '@lucide/svelte';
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

<section id="download" aria-labelledby="download-heading" class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
  <div class="mx-auto max-w-2xl text-center">
    <h2 id="download-heading" class="text-3xl font-bold tracking-[-0.025em] text-[var(--ink-1)] sm:text-4xl">
      Get Notebox {RELEASE_INFO.version}.
    </h2>
    <p class="mt-3 text-[17px] leading-[1.5] text-[var(--ink-2)]">
      Free, MIT-licensed, and built natively for Windows 10 (1809+) and Windows 11 (x64).
    </p>
  </div>

  <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
    <!-- Installer -->
    <article class="flex flex-col justify-between rounded-[24px] bg-[var(--page-surface-alt)] p-8">
      <div>
        <p class="text-xs font-medium text-[var(--brand-text)]">{RELEASE_INFO.installer.badge}</p>
        <h3 class="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-1)]">
          {RELEASE_INFO.installer.name}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">{RELEASE_INFO.installer.summary}</p>
        <ul class="mt-6 space-y-2.5 text-sm text-[var(--ink-2)]">
          {#each RELEASE_INFO.installer.bullets as bullet}
            <li class="flex items-start gap-2.5">
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          {/each}
        </ul>
      </div>

      <div class="mt-8">
        <a
          href={RELEASE_INFO.installer.url}
          class="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[var(--brand)] px-6 py-2.5 text-sm font-medium text-[var(--brand-on)] transition-colors hover:bg-[var(--brand-hover)]"
        >
          Download {RELEASE_INFO.installer.filename}
        </a>
      </div>
    </article>

    <!-- Portable -->
    <article class="flex flex-col justify-between rounded-[24px] bg-[var(--page-surface-alt)] p-8">
      <div>
        <p class="text-xs font-medium text-[var(--ink-2)]">{RELEASE_INFO.portable.badge}</p>
        <h3 class="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink-1)]">
          {RELEASE_INFO.portable.name}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">{RELEASE_INFO.portable.summary}</p>
        <ul class="mt-6 space-y-2.5 text-sm text-[var(--ink-2)]">
          {#each RELEASE_INFO.portable.bullets as bullet}
            <li class="flex items-start gap-2.5">
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          {/each}
        </ul>
      </div>

      <div class="mt-8">
        <a
          href={RELEASE_INFO.portable.url}
          class="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--page-surface)] px-6 py-2.5 text-sm font-medium text-[var(--ink-1)] transition-opacity hover:opacity-85"
        >
          Download {RELEASE_INFO.portable.filename}
        </a>
      </div>
    </article>
  </div>

  <!-- Quiet Checksum Verification Disclosure -->
  <div class="mt-8 text-center">
    <button
      type="button"
      onclick={() => (showChecksums = !showChecksums)}
      aria-expanded={showChecksums}
      class="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[var(--brand-text)] transition-opacity hover:opacity-80"
    >
      <span>{showChecksums ? 'Hide SHA-256 checksums' : 'Verify SHA-256 checksums'}</span>
      <ChevronRight
        class="h-4 w-4 transition-transform {showChecksums ? 'rotate-90' : ''}"
        aria-hidden="true"
      />
    </button>

    {#if showChecksums}
      <div class="mx-auto mt-4 max-w-3xl rounded-2xl bg-[var(--page-surface-alt)] p-5 text-left">
        <div class="space-y-3">
          {#each [
            { id: 'exe', label: RELEASE_INFO.installer.filename, hash: RELEASE_INFO.installer.sha256 },
            { id: 'zip', label: RELEASE_INFO.portable.filename, hash: RELEASE_INFO.portable.sha256 },
          ] as row}
            <div class="flex flex-col gap-2 border-b border-[var(--hairline-subtle)] pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div class="min-w-0">
                <p class="text-xs font-semibold text-[var(--ink-1)]">{row.label}</p>
                <code class="block truncate font-mono text-xs text-[var(--ink-2)]">{row.hash}</code>
              </div>
              <button
                type="button"
                onclick={() => copyValue(row.id, row.hash)}
                class="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--page-surface)] px-3.5 text-xs font-medium text-[var(--ink-1)]"
              >
                {#if copiedKey === row.id}
                  <Check class="h-3.5 w-3.5 text-[var(--success-text)]" aria-hidden="true" />
                  <span>Copied</span>
                {:else}
                  <Copy class="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                {/if}
              </button>
            </div>
          {/each}

          <div class="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <code class="truncate font-mono text-xs text-[var(--ink-2)]">{psVerifyCommand}</code>
            <button
              type="button"
              onclick={() => copyValue('ps', psVerifyCommand)}
              class="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--page-surface)] px-3.5 text-xs font-medium text-[var(--ink-1)]"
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
      </div>
    {/if}
  </div>
</section>
