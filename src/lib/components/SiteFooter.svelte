<script lang="ts">
  import { RELEASE_INFO } from '$lib/data/notebox';
</script>

<footer class="bg-[var(--page-surface-alt)]">
  <div class="mx-auto max-w-5xl px-4 py-10 sm:px-6">
    <p class="text-xs leading-relaxed text-[var(--ink-3)]">
      Notebox {RELEASE_INFO.version} requires Windows 10 (1809 or later) or Windows 11 on x64 hardware. Locked notes are encrypted locally using AES-256-GCM with 96-bit random nonces; passphrases are never stored or transmitted.
    </p>

    <div
      class="mt-6 flex flex-col gap-4 border-t border-[var(--hairline-subtle)] pt-6 text-xs text-[var(--ink-2)] sm:flex-row sm:items-center sm:justify-between"
    >
      <p>Copyright &copy; 2026 RetsardCo. Released under the MIT License.</p>

      <nav aria-label="Footer links" class="flex flex-wrap items-center gap-x-5 gap-y-2">
        <a
          href={RELEASE_INFO.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-[var(--ink-1)]"
        >
          GitHub
        </a>
        <a
          href={RELEASE_INFO.releasePageUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-[var(--ink-1)]"
        >
          Release Notes
        </a>
        <a
          href={RELEASE_INFO.docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-[var(--ink-1)]"
        >
          Documentation
        </a>
        <a
          href={RELEASE_INFO.licenseUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-[var(--ink-1)]"
        >
          License
        </a>
      </nav>
    </div>
  </div>
</footer>
