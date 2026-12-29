<script lang="ts">
  import { RELEASE_INFO } from '$lib/data/notebox';
</script>

<footer class="border-t border-[var(--hairline)] bg-[var(--page-surface)]">
  <div
    class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6"
  >
    <div class="flex items-center gap-3">
      <img
        src="/images/notebox-icon.png"
        alt="Notebox logo"
        width="28"
        height="28"
        class="h-7 w-7 rounded-lg"
      />
      <div>
        <p class="text-sm font-bold text-[var(--ink-1)]">Notebox {RELEASE_INFO.version}</p>
        <p class="text-xs text-[var(--ink-2)]">
          Local-first Markdown workspace · MIT License · RetsardCo
        </p>
      </div>
    </div>

    <nav aria-label="Footer links" class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--ink-2)]">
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
        MIT License
      </a>
    </nav>
  </div>
</footer>
