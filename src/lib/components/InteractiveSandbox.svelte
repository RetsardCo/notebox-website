<script lang="ts">
  import { onMount } from 'svelte';
  import {
    Check,
    CircleCheck,
    Code,
    Eye,
    FileText,
    Folder,
    Hash,
    Heading1,
    Heading2,
    Heading3,
    Italic,
    KeyRound,
    Lock,
    LockOpen,
    Palette,
    PanelLeft,
    Pin,
    Plus,
    Replace,
    RotateCcw,
    Search,
    SquareCheck,
    Table,
    TextWrap,
    Trash,
    Undo2,
    X,
    ZoomIn,
    ZoomOut,
  } from '@lucide/svelte';
  import { PALETTES } from '$lib/data/notebox';
  import { demoStore, stripMarkdownPreview } from '$lib/stores/demoStore.svelte';
  import { ACCENT_PRESETS, parseHexColor } from '$lib/utils/contrast';
  import { renderSafeMarkdown } from '$lib/utils/markdown';

  let searchInputEl = $state<HTMLInputElement | null>(null);
  let editorTextareaEl = $state<HTMLTextAreaElement | null>(null);
  let findInputEl = $state<HTMLInputElement | null>(null);
  let accentInputText = $state('');
  let unlockPasscode = $state('');
  let unlockError = $state('');
  let cursorLine = $state(1);
  let cursorCol = $state(1);
  let replaceFeedback = $state('');

  onMount(() => {
    demoStore.hydrate();
    accentInputText = demoStore.customAccent ?? '';
  });

  $effect(() => {
    accentInputText = demoStore.customAccent ?? demoStore.accentDiagnostics.activeAccent;
  });

  const sandboxInlineStyle = $derived.by(() => {
    const vars = demoStore.accentDiagnostics.cssVars;
    if (!vars) return '';
    return Object.entries(vars)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ');
  });

  const renderedHtml = $derived.by(() => {
    const note = demoStore.activeNote;
    if (!note || demoStore.isActiveLocked) return '';
    return renderSafeMarkdown(note.content, demoStore.findOpen ? demoStore.findQuery : '');
  });

  function handleAccentTextCommit() {
    const parsed = parseHexColor(accentInputText);
    if (parsed) {
      demoStore.setCustomAccent(parsed);
    } else {
      accentInputText = demoStore.accentDiagnostics.activeAccent;
    }
  }

  function handleUnlockSubmit(e: Event) {
    e.preventDefault();
    if (!demoStore.activeNote) return;
    const ok = demoStore.unlockNote(demoStore.activeNote.id, unlockPasscode);
    if (ok) {
      unlockPasscode = '';
      unlockError = '';
    } else {
      unlockError = 'Incorrect passphrase. Hint: use "notebox" for this demo note.';
    }
  }

  function handlePreviewClick(e: MouseEvent) {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target instanceof HTMLInputElement && target.classList.contains('nb-task-checkbox')) {
      const rawIdx = target.dataset.checkboxIndex;
      const note = demoStore.activeNote;
      if (rawIdx !== undefined && note) {
        demoStore.toggleChecklistAtOccurrence(note.id, Number(rawIdx));
      }
    }
  }

  function insertSnippet(snippet: string) {
    const note = demoStore.activeNote;
    if (!note || demoStore.isActiveLocked) return;
    if (demoStore.editorMode !== 'markdown') {
      demoStore.editorMode = 'markdown';
    }
    const nextContent = note.content.endsWith('\n')
      ? `${note.content}${snippet}`
      : `${note.content}\n${snippet}`;
    demoStore.updateNoteContent(note.id, nextContent);
    requestAnimationFrame(() => {
      editorTextareaEl?.focus();
    });
  }

  function updateCursorPos() {
    if (!editorTextareaEl) return;
    const pos = editorTextareaEl.selectionStart ?? 0;
    const before = editorTextareaEl.value.slice(0, pos);
    const lines = before.split('\n');
    cursorLine = lines.length;
    cursorCol = lines[lines.length - 1].length + 1;
  }

  function handleSandboxKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      demoStore.sidebarCollapsed = false;
      demoStore.mobilePane = 'sidebar';
      requestAnimationFrame(() => searchInputEl?.focus());
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      demoStore.findOpen = true;
      requestAnimationFrame(() => findInputEl?.focus());
    }
  }

  function handleReplaceAll() {
    const count = demoStore.replaceAllMatches();
    replaceFeedback = count > 0 ? `Replaced ${count}` : 'No matches';
    setTimeout(() => {
      replaceFeedback = '';
    }, 2000);
  }

  const activeViewLabel = $derived.by(() => {
    if (demoStore.activeFolderId) {
      return demoStore.folders.find((f) => f.id === demoStore.activeFolderId)?.name ?? 'Folder';
    }
    if (demoStore.activeTag) return `#${demoStore.activeTag}`;
    if (demoStore.activeSmartView === 'pinned') return 'Pinned';
    if (demoStore.activeSmartView === 'checklists') return 'Checklists';
    if (demoStore.activeSmartView === 'trash') return 'Recently Deleted';
    return 'All Notes';
  });
</script>

<section
  id="sandbox"
  aria-labelledby="sandbox-heading"
  class="mx-auto max-w-6xl px-4 pb-20 sm:px-6"
>
  <div class="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p class="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--brand-text)]">
        Live Browser Workspace
      </p>
      <h2
        id="sandbox-heading"
        class="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink-1)] sm:text-3xl"
      >
        Try Notebox right here — switch themes, edit Markdown, unlock AES-256 notes
      </h2>
    </div>

    <button
      type="button"
      onclick={() => demoStore.resetDemoVault()}
      class="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[var(--hairline)] bg-[var(--page-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-2)] transition-colors hover:bg-[var(--page-surface-alt)] hover:text-[var(--ink-1)] lg:self-auto"
    >
      <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Reset Demo Vault</span>
    </button>
  </div>

  <!-- Interactive Theme & WCAG Accent Control Bar -->
  <div
    class="mb-4 flex flex-col gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--page-surface)] p-3.5 shadow-[var(--shadow-card)] xl:flex-row xl:items-center xl:justify-between"
  >
    <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Notebox themes">
      {#each PALETTES as palette}
        <button
          type="button"
          onclick={() => demoStore.setTheme(palette.id)}
          aria-pressed={demoStore.theme === palette.id}
          class="inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all {demoStore.theme === palette.id
            ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand-text)]'
            : 'border-[var(--hairline)] bg-[var(--page-surface-alt)] text-[var(--ink-2)] hover:text-[var(--ink-1)]'}"
        >
          <span
            class="h-3 w-3 rounded-full border border-black/15"
            style="background-color: {palette.accent};"
            aria-hidden="true"
          ></span>
          <span>{palette.name}</span>
        </button>
      {/each}
    </div>

    <div class="flex flex-wrap items-center gap-2.5 border-t border-[var(--hairline-subtle)] pt-2.5 xl:border-t-0 xl:pt-0">
      <div class="flex items-center gap-1.5">
        <Palette class="h-3.5 w-3.5 text-[var(--ink-3)]" aria-hidden="true" />
        <span class="text-xs font-medium text-[var(--ink-2)]">Accent:</span>
      </div>

      <div class="flex items-center gap-1">
        {#each ACCENT_PRESETS.slice(0, 6) as preset}
          <button
            type="button"
            onclick={() => demoStore.setCustomAccent(preset)}
            aria-label="Apply custom accent {preset}"
            class="h-7 w-7 rounded-lg border transition-transform hover:scale-105 {demoStore.customAccent === preset
              ? 'ring-2 ring-[var(--brand)] ring-offset-1'
              : 'border-black/15'}"
            style="background-color: {preset};"
          ></button>
        {/each}
      </div>

      <div class="flex items-center gap-1.5">
        <label class="sr-only" for="sandbox-accent-picker">Custom accent color picker</label>
        <input
          id="sandbox-accent-picker"
          type="color"
          value={demoStore.accentDiagnostics.activeAccent}
          oninput={(e) => demoStore.setCustomAccent((e.currentTarget as HTMLInputElement).value)}
          class="h-8 w-8 cursor-pointer rounded-lg border border-[var(--hairline)] bg-transparent p-0.5"
        />
        <label class="sr-only" for="sandbox-accent-hex">Custom accent hex value</label>
        <input
          id="sandbox-accent-hex"
          type="text"
          bind:value={accentInputText}
          onblur={handleAccentTextCommit}
          onkeydown={(e) => e.key === 'Enter' && handleAccentTextCommit()}
          class="h-8 w-20 rounded-lg border border-[var(--hairline)] bg-[var(--page-surface-alt)] px-2 font-mono text-xs text-[var(--ink-1)]"
          maxlength={7}
        />
        {#if demoStore.customAccent}
          <button
            type="button"
            onclick={() => demoStore.setCustomAccent(null)}
            class="rounded-lg px-2 py-1 text-xs font-medium text-[var(--ink-2)] hover:bg-[var(--page-surface-alt)]"
          >
            Default
          </button>
        {/if}
      </div>

      <div
        class="inline-flex items-center gap-1.5 rounded-lg bg-[var(--success-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--success-text)]"
        title="WCAG contrast ratio calculated by Notebox's real customColors contrast engine"
      >
        <CircleCheck class="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          Text {demoStore.accentDiagnostics.resolvedAccentTextRatio}:1 · Btn {demoStore.accentDiagnostics.buttonRatio}:1
        </span>
      </div>
    </div>
  </div>

  <!-- Three-Island Authentic Notebox Window -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    role="region"
    aria-label="Interactive Notebox workspace sandbox"
    onkeydown={handleSandboxKeydown}
    data-sandbox-theme={demoStore.theme}
    style={sandboxInlineStyle}
    class="overflow-hidden rounded-[20px] border border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-text-1)] shadow-[var(--shadow-frame)] transition-colors duration-300"
  >
    <!-- Authentic 38px Title Bar -->
    <div
      class="flex h-[42px] items-center justify-between border-b border-[var(--nb-border-subtle)] bg-[var(--nb-titlebar)] px-3.5"
    >
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-1.5" aria-hidden="true">
          <span class="h-3 w-3 rounded-full bg-[#FF5F57]"></span>
          <span class="h-3 w-3 rounded-full bg-[#FEBC2E]"></span>
          <span class="h-3 w-3 rounded-full bg-[#28C840]"></span>
        </div>
        <button
          type="button"
          onclick={() => (demoStore.sidebarCollapsed = !demoStore.sidebarCollapsed)}
          class="hidden h-7 w-7 items-center justify-center rounded-md text-[var(--nb-text-2)] transition-colors hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)] lg:inline-flex"
          title="Toggle sidebar (Ctrl+\)"
          aria-label="Toggle sidebar"
          aria-pressed={!demoStore.sidebarCollapsed}
        >
          <PanelLeft class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div class="flex min-w-0 items-center gap-2 text-xs font-medium text-[var(--nb-text-2)]">
        <img
          src="/images/notebox-icon.png"
          alt=""
          width="16"
          height="16"
          class="h-4 w-4 rounded-sm"
        />
        <span class="truncate">
          {demoStore.activeNote ? `${demoStore.activeNote.title} — Notebox` : 'Notebox'}
        </span>
      </div>

      <div class="flex items-center gap-1.5">
        <span
          class="hidden rounded-md bg-[var(--nb-accent-light)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--nb-accent-text)] sm:inline-flex"
        >
          {PALETTES.find((p) => p.id === demoStore.theme)?.name}
        </span>
      </div>
    </div>

    <!-- Responsive Narrow Segmented Switcher (< 900px / lg) -->
    <div
      class="grid grid-cols-3 gap-1.5 border-b border-[var(--nb-border-subtle)] bg-[var(--nb-titlebar)] p-2 lg:hidden"
      role="tablist"
      aria-label="Workspace panes"
    >
      <button
        type="button"
        role="tab"
        aria-selected={demoStore.mobilePane === 'sidebar'}
        onclick={() => (demoStore.mobilePane = 'sidebar')}
        class="min-h-[44px] rounded-xl text-xs font-semibold transition-colors {demoStore.mobilePane === 'sidebar'
          ? 'bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)]'
          : 'bg-[var(--nb-sidebar)] text-[var(--nb-text-2)]'}"
      >
        Folders ({demoStore.counts.all})
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={demoStore.mobilePane === 'notes'}
        onclick={() => (demoStore.mobilePane = 'notes')}
        class="min-h-[44px] rounded-xl text-xs font-semibold transition-colors {demoStore.mobilePane === 'notes'
          ? 'bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)]'
          : 'bg-[var(--nb-sidebar)] text-[var(--nb-text-2)]'}"
      >
        Notes ({demoStore.filteredNotes.length})
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={demoStore.mobilePane === 'editor'}
        onclick={() => (demoStore.mobilePane = 'editor')}
        class="min-h-[44px] rounded-xl text-xs font-semibold transition-colors {demoStore.mobilePane === 'editor'
          ? 'bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)]'
          : 'bg-[var(--nb-sidebar)] text-[var(--nb-text-2)]'}"
      >
        Editor
      </button>
    </div>

    <!-- Three-Island Workspace Container (10px gutters, 16px radii) -->
    <div class="flex min-h-[560px] flex-col gap-[10px] p-[10px] lg:h-[600px] lg:flex-row">
      <!-- ISLAND 1: Sidebar -->
      {#if !demoStore.sidebarCollapsed}
        <aside
          aria-label="Vault navigation"
          class="flex w-full shrink-0 flex-col rounded-[16px] border border-[var(--nb-border)] bg-[var(--nb-sidebar)] p-3 lg:w-[228px] {demoStore.mobilePane === 'sidebar'
            ? 'flex'
            : 'hidden lg:flex'}"
        >
          <div class="relative">
            <Search
              class="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--nb-text-3)]"
              aria-hidden="true"
            />
            <label for="sandbox-search" class="sr-only">Search notes</label>
            <input
              id="sandbox-search"
              bind:this={searchInputEl}
              type="search"
              bind:value={demoStore.searchQuery}
              placeholder="Search notes... (Ctrl+K)"
              class="h-9 w-full rounded-[10px] border border-[var(--nb-border)] bg-[var(--nb-input)] pr-2.5 pl-8 text-xs text-[var(--nb-text-1)] placeholder:text-[var(--nb-text-3)] focus:border-[var(--nb-accent)] focus:outline-none"
            />
          </div>

          <div class="mt-4 flex-1 space-y-4 overflow-y-auto pr-0.5">
            <div>
              <p class="px-2 text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--nb-text-3)]">
                Quick Access
              </p>
              <div class="mt-1 space-y-0.5">
                {#each [
                  { id: 'all' as const, label: 'All Notes', count: demoStore.counts.all },
                  { id: 'pinned' as const, label: 'Pinned', count: demoStore.counts.pinned },
                  { id: 'checklists' as const, label: 'Checklists', count: demoStore.counts.checklists },
                  { id: 'trash' as const, label: 'Recently Deleted', count: demoStore.counts.trash },
                ] as view}
                  <button
                    type="button"
                    onclick={() => demoStore.selectSmartView(view.id)}
                    class="flex min-h-[36px] w-full items-center justify-between rounded-[10px] px-2.5 py-1.5 text-xs font-medium transition-colors {demoStore.activeSmartView === view.id &&
                    !demoStore.activeFolderId &&
                    !demoStore.activeTag
                      ? 'bg-[var(--nb-sidebar-active)] font-semibold text-[var(--nb-accent-text)]'
                      : 'text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)]'}"
                  >
                    <span class="flex items-center gap-2">
                      {#if view.id === 'pinned'}
                        <Pin class="h-3.5 w-3.5" aria-hidden="true" />
                      {:else if view.id === 'checklists'}
                        <SquareCheck class="h-3.5 w-3.5" aria-hidden="true" />
                      {:else if view.id === 'trash'}
                        <Trash class="h-3.5 w-3.5" aria-hidden="true" />
                      {:else}
                        <FileText class="h-3.5 w-3.5" aria-hidden="true" />
                      {/if}
                      <span>{view.label}</span>
                    </span>
                    <span class="font-mono text-[11px] opacity-80">{view.count}</span>
                  </button>
                {/each}
              </div>
            </div>

            <div>
              <p class="px-2 text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--nb-text-3)]">
                Folders
              </p>
              <div class="mt-1 space-y-0.5">
                {#each demoStore.folders as folder}
                  <button
                    type="button"
                    onclick={() => demoStore.selectFolder(folder.id)}
                    class="flex min-h-[36px] w-full items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-xs font-medium transition-colors {demoStore.activeFolderId === folder.id
                      ? 'bg-[var(--nb-sidebar-active)] font-semibold text-[var(--nb-accent-text)]'
                      : 'text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)]'}"
                  >
                    <Folder class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span class="truncate">{folder.name}</span>
                  </button>
                {/each}
              </div>
            </div>

            <div>
              <p class="px-2 text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--nb-text-3)]">
                Tags
              </p>
              <div class="mt-1.5 flex flex-wrap gap-1.5 px-1">
                {#each demoStore.allTags as tag}
                  <button
                    type="button"
                    onclick={() => demoStore.selectTag(tag.name)}
                    class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors {demoStore.activeTag === tag.name
                      ? 'bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)]'
                      : 'bg-[var(--nb-sidebar-hover)] text-[var(--nb-text-2)] hover:text-[var(--nb-text-1)]'}"
                  >
                    <Hash class="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{tag.name}</span>
                  </button>
                {/each}
              </div>
            </div>
          </div>
        </aside>
      {/if}

      <!-- ISLAND 2: Note List -->
      <section
        aria-label="Notes list"
        class="flex w-full shrink-0 flex-col rounded-[16px] border border-[var(--nb-border)] bg-[var(--nb-notelist)] p-3 lg:w-[264px] {demoStore.mobilePane === 'notes'
          ? 'flex'
          : 'hidden lg:flex'}"
      >
        <div class="flex items-center justify-between gap-2 pb-2.5">
          <div>
            <h3 class="text-xs font-bold tracking-wide uppercase text-[var(--nb-text-1)]">
              {activeViewLabel}
            </h3>
            <p class="text-[11px] text-[var(--nb-text-3)]">
              {demoStore.filteredNotes.length} {demoStore.filteredNotes.length === 1 ? 'note' : 'notes'}
            </p>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              onclick={() => (demoStore.sortBy = demoStore.sortBy === 'updated' ? 'title' : 'updated')}
              class="rounded-lg border border-[var(--nb-border)] bg-[var(--nb-card)] px-2 py-1 text-[11px] font-medium text-[var(--nb-text-2)] hover:text-[var(--nb-text-1)]"
              title="Change sort order"
            >
              {demoStore.sortBy === 'updated' ? 'Recent' : 'A–Z'}
            </button>
            <button
              type="button"
              onclick={() => demoStore.createNote(false)}
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)] transition-opacity hover:opacity-90"
              title="Create new note (Ctrl+N)"
              aria-label="Create new note"
            >
              <Plus class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div class="flex-1 space-y-2 overflow-y-auto pr-0.5">
          {#if demoStore.filteredNotes.length === 0}
            <div class="rounded-xl border border-dashed border-[var(--nb-border)] p-5 text-center">
              <p class="text-xs font-medium text-[var(--nb-text-2)]">No matching notes</p>
              <button
                type="button"
                onclick={() => {
                  demoStore.searchQuery = '';
                  demoStore.selectSmartView('all');
                }}
                class="mt-2 text-xs font-semibold text-[var(--nb-accent-text)] underline"
              >
                Show all notes
              </button>
            </div>
          {:else}
            {#each demoStore.filteredNotes as note (note.id)}
              <div
                class="group rounded-[12px] border p-2.5 transition-colors {demoStore.activeNoteId === note.id
                  ? 'border-[var(--nb-border-card-active)] bg-[var(--nb-card-active)]'
                  : 'border-[var(--nb-border-subtle)] bg-[var(--nb-card)] hover:bg-[var(--nb-card-hover)]'}"
              >
                <div class="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onclick={() => demoStore.openNote(note.id)}
                    class="min-w-0 flex-1 text-left"
                  >
                    <div class="flex items-center gap-1.5">
                      {#if note.locked}
                        <Lock class="h-3 w-3 shrink-0 text-[var(--nb-accent-text)]" aria-hidden="true" />
                      {/if}
                      {#if note.pinned}
                        <Pin class="h-3 w-3 shrink-0 text-[var(--nb-accent-text)]" aria-hidden="true" />
                      {/if}
                      <span class="truncate text-[13px] font-semibold text-[var(--nb-text-1)]">
                        {note.title}
                      </span>
                    </div>
                    <p class="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-[var(--nb-text-2)]">
                      {note.locked && !demoStore.unlockedIds.includes(note.id)
                        ? 'AES-256-GCM encrypted payload — click to unlock'
                        : stripMarkdownPreview(note.content)}
                    </p>
                  </button>
                </div>

                <div class="mt-2 flex items-center justify-between gap-2 text-[10.5px] text-[var(--nb-text-3)]">
                  <div class="flex items-center gap-1.5">
                    <span>{note.updatedAt}</span>
                    <span>·</span>
                    <span class="rounded bg-[var(--nb-sidebar)] px-1.5 py-0.5 text-[10px] font-medium">
                      {note.folderName}
                    </span>
                  </div>

                  <div class="flex items-center gap-1">
                    {#if note.isTrash}
                      <button
                        type="button"
                        onclick={() => demoStore.restoreFromTrash(note.id)}
                        class="rounded p-1 text-[var(--nb-accent-text)] hover:bg-[var(--nb-accent-light)]"
                        title="Restore note"
                        aria-label="Restore {note.title}"
                      >
                        <Undo2 class="h-3 w-3" aria-hidden="true" />
                      </button>
                    {:else}
                      <button
                        type="button"
                        onclick={() => demoStore.togglePin(note.id)}
                        class="rounded p-1 hover:bg-[var(--nb-sidebar-hover)] {note.pinned
                          ? 'text-[var(--nb-accent-text)]'
                          : 'opacity-70 hover:opacity-100'}"
                        title={note.pinned ? 'Unpin note' : 'Pin note'}
                        aria-label={note.pinned ? `Unpin ${note.title}` : `Pin ${note.title}`}
                      >
                        <Pin class="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onclick={() => demoStore.moveToTrash(note.id)}
                        class="rounded p-1 opacity-70 hover:bg-[var(--nb-sidebar-hover)] hover:opacity-100"
                        title="Move to trash"
                        aria-label="Move {note.title} to trash"
                      >
                        <Trash class="h-3 w-3" aria-hidden="true" />
                      </button>
                    {/if}
                  </div>
                </div>
              </div>
            {/each}
          {/if}
        </div>
      </section>

      <!-- ISLAND 3: Multi-Tab Editor -->
      <div
        class="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[16px] border border-[var(--nb-border)] bg-[var(--nb-editor)] {demoStore.mobilePane === 'editor'
          ? 'flex'
          : 'hidden lg:flex'}"
      >
        <!-- Tab Bar -->
        <div
          class="flex h-10 items-center gap-1 overflow-x-auto border-b border-[var(--nb-border-subtle)] bg-[var(--nb-tabbar)] px-2 [scrollbar-width:thin]"
          role="tablist"
          aria-label="Open note tabs"
        >
          {#each demoStore.openTabs as tab (tab.id)}
            <div
              class="flex h-8 max-w-[190px] shrink-0 items-center gap-1.5 rounded-[10px] border px-2.5 text-xs transition-colors {demoStore.activeNoteId === tab.id
                ? 'border-[var(--nb-border-tab-active)] bg-[var(--nb-tab-active)] font-semibold text-[var(--nb-text-1)]'
                : 'border-transparent text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)]'}"
            >
              <button
                type="button"
                role="tab"
                aria-selected={demoStore.activeNoteId === tab.id}
                onclick={() => demoStore.openNote(tab.id)}
                class="flex min-w-0 flex-1 items-center gap-1.5 truncate text-left"
              >
                {#if tab.locked}
                  <Lock class="h-3 w-3 shrink-0 text-[var(--nb-accent-text)]" aria-hidden="true" />
                {/if}
                <span class="truncate">{tab.title}</span>
              </button>
              <button
                type="button"
                onclick={() => demoStore.closeTab(tab.id)}
                class="rounded p-0.5 text-[var(--nb-text-3)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                aria-label="Close {tab.title} tab"
              >
                <X class="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          {/each}

          <button
            type="button"
            onclick={() => demoStore.createNote(true)}
            class="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
            title="New scratchpad tab (Ctrl+T)"
            aria-label="New scratchpad tab"
          >
            <Plus class="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <!-- Formatting Toolbar -->
        {#if demoStore.activeNote && !demoStore.isActiveLocked}
          <div
            class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nb-border-subtle)] bg-[var(--nb-toolbar)] px-3 py-1.5"
          >
            <div class="flex flex-wrap items-center gap-1">
              <div
                class="mr-1 inline-flex rounded-lg border border-[var(--nb-border)] bg-[var(--nb-sidebar)] p-0.5"
                role="group"
                aria-label="Editor view mode"
              >
                <button
                  type="button"
                  onclick={() => (demoStore.editorMode = 'preview')}
                  class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors {demoStore.editorMode === 'preview'
                    ? 'bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)]'
                    : 'text-[var(--nb-text-2)]'}"
                >
                  <Eye class="h-3 w-3" aria-hidden="true" />
                  <span>Rich View</span>
                </button>
                <button
                  type="button"
                  onclick={() => (demoStore.editorMode = 'markdown')}
                  class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors {demoStore.editorMode === 'markdown'
                    ? 'bg-[var(--nb-accent)] text-[var(--nb-accent-contrast)]'
                    : 'text-[var(--nb-text-2)]'}"
                >
                  <Code class="h-3 w-3" aria-hidden="true" />
                  <span>Markdown</span>
                </button>
              </div>

              <button
                type="button"
                onclick={() => insertSnippet('## Section Heading\n')}
                class="rounded-md p-1.5 text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                title="Insert Heading 2"
                aria-label="Insert Heading 2"
              >
                <Heading2 class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onclick={() => insertSnippet('### Subheading\n')}
                class="rounded-md p-1.5 text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                title="Insert Heading 3"
                aria-label="Insert Heading 3"
              >
                <Heading3 class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onclick={() => insertSnippet('**bold phrase**')}
                class="rounded-md px-2 py-1 text-xs font-bold text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                title="Insert Bold"
                aria-label="Insert Bold"
              >
                B
              </button>
              <button
                type="button"
                onclick={() => insertSnippet('*italic phrase*')}
                class="rounded-md p-1.5 text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                title="Insert Italic"
                aria-label="Insert Italic"
              >
                <Italic class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onclick={() => insertSnippet('- [ ] New task item')}
                class="rounded-md p-1.5 text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                title="Insert Checklist Item"
                aria-label="Insert Checklist Item"
              >
                <SquareCheck class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onclick={() => insertSnippet('| Column A | Column B |\n| --- | --- |\n| Local | Fast |')}
                class="rounded-md p-1.5 text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)] hover:text-[var(--nb-text-1)]"
                title="Insert Table"
                aria-label="Insert Table"
              >
                <Table class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div class="flex items-center gap-1">
              {#if demoStore.activeNote.locked}
                <button
                  type="button"
                  onclick={() => demoStore.activeNote && demoStore.lockNote(demoStore.activeNote.id)}
                  class="inline-flex items-center gap-1 rounded-lg bg-[var(--nb-accent-light)] px-2.5 py-1 text-[11px] font-semibold text-[var(--nb-accent-text)]"
                >
                  <Lock class="h-3 w-3" aria-hidden="true" />
                  <span>Re-lock</span>
                </button>
              {/if}
              <button
                type="button"
                onclick={() => (demoStore.findOpen = !demoStore.findOpen)}
                class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium {demoStore.findOpen
                  ? 'bg-[var(--nb-accent-light)] text-[var(--nb-accent-text)]'
                  : 'text-[var(--nb-text-2)] hover:bg-[var(--nb-sidebar-hover)]'}"
                title="Find and Replace (Ctrl+F)"
              >
                <Search class="h-3 w-3" aria-hidden="true" />
                <span>Find</span>
              </button>
            </div>
          </div>
        {/if}

        <!-- Collapsible Find & Replace Bar -->
        {#if demoStore.findOpen && demoStore.activeNote && !demoStore.isActiveLocked}
          <div
            class="flex flex-wrap items-center gap-2 border-b border-[var(--nb-border-subtle)] bg-[var(--nb-sidebar)] px-3 py-2"
          >
            <input
              bind:this={findInputEl}
              type="text"
              bind:value={demoStore.findQuery}
              placeholder="Find in note..."
              aria-label="Find in note"
              class="h-7 w-36 rounded-md border border-[var(--nb-border)] bg-[var(--nb-input)] px-2 text-xs text-[var(--nb-text-1)] focus:border-[var(--nb-accent)] focus:outline-none"
            />
            <span class="font-mono text-[11px] text-[var(--nb-text-3)]">
              {demoStore.findMatchesCount} {demoStore.findMatchesCount === 1 ? 'match' : 'matches'}
            </span>
            <input
              type="text"
              bind:value={demoStore.replaceQuery}
              placeholder="Replace with..."
              aria-label="Replace with"
              class="h-7 w-36 rounded-md border border-[var(--nb-border)] bg-[var(--nb-input)] px-2 text-xs text-[var(--nb-text-1)] focus:border-[var(--nb-accent)] focus:outline-none"
            />
            <button
              type="button"
              onclick={handleReplaceAll}
              class="inline-flex h-7 items-center gap-1 rounded-md bg-[var(--nb-accent)] px-2.5 text-[11px] font-semibold text-[var(--nb-accent-contrast)]"
            >
              <Replace class="h-3 w-3" aria-hidden="true" />
              <span>Replace All</span>
            </button>
            {#if replaceFeedback}
              <span class="text-[11px] font-medium text-[var(--nb-accent-text)]">{replaceFeedback}</span>
            {/if}
            <button
              type="button"
              onclick={() => (demoStore.findOpen = false)}
              class="ml-auto rounded p-1 text-[var(--nb-text-3)] hover:text-[var(--nb-text-1)]"
              aria-label="Close find bar"
            >
              <X class="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        {/if}

        <!-- Main Editor Surface -->
        <div class="flex-1 overflow-y-auto p-5 sm:p-6">
          {#if !demoStore.activeNote}
            <div class="flex h-full flex-col items-center justify-center text-center">
              <FileText class="h-10 w-10 text-[var(--nb-text-3)]" aria-hidden="true" />
              <p class="mt-3 text-sm font-semibold text-[var(--nb-text-1)]">No active note tab</p>
              <p class="mt-1 text-xs text-[var(--nb-text-2)]">
                Select a note from the list or open a fresh scratchpad.
              </p>
              <button
                type="button"
                onclick={() => demoStore.createNote(true)}
                class="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--nb-accent)] px-4 py-2 text-xs font-semibold text-[var(--nb-accent-contrast)]"
              >
                <Plus class="h-3.5 w-3.5" aria-hidden="true" />
                <span>New Scratchpad</span>
              </button>
            </div>
          {:else if demoStore.isActiveLocked}
            <div class="mx-auto flex h-full max-w-sm flex-col items-center justify-center text-center">
              <div
                class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--nb-accent-light)] text-[var(--nb-accent-text)]"
              >
                <KeyRound class="h-6 w-6" aria-hidden="true" />
              </div>
              <h4 class="mt-4 text-base font-bold text-[var(--nb-text-1)]">
                AES-256-GCM Encrypted Note
              </h4>
              <p class="mt-1.5 text-xs leading-relaxed text-[var(--nb-text-2)]">
                Enter the passphrase to decrypt this note in memory. Demo passphrase:
                <code class="rounded bg-[var(--nb-code-bg)] px-1.5 py-0.5 font-mono font-semibold text-[var(--nb-accent-text)]">notebox</code>
              </p>

              <form onsubmit={handleUnlockSubmit} class="mt-4 flex w-full gap-2">
                <label for="sandbox-unlock-pass" class="sr-only">Note passphrase</label>
                <input
                  id="sandbox-unlock-pass"
                  type="password"
                  bind:value={unlockPasscode}
                  placeholder="Enter passphrase (notebox)"
                  class="h-10 flex-1 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-input)] px-3 text-xs text-[var(--nb-text-1)] focus:border-[var(--nb-accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  class="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--nb-accent)] px-4 text-xs font-semibold text-[var(--nb-accent-contrast)]"
                >
                  <LockOpen class="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unlock</span>
                </button>
              </form>
              {#if unlockError}
                <p class="mt-2 text-xs font-medium text-red-500">{unlockError}</p>
              {/if}
            </div>
          {:else}
            <div class="mx-auto max-w-2xl">
              <label for="sandbox-note-title" class="sr-only">Note title</label>
              <input
                id="sandbox-note-title"
                type="text"
                value={demoStore.activeNote.title}
                oninput={(e) =>
                  demoStore.activeNote &&
                  demoStore.updateNoteTitle(
                    demoStore.activeNote.id,
                    (e.currentTarget as HTMLInputElement).value,
                  )}
                class="w-full bg-transparent text-xl font-extrabold tracking-tight text-[var(--nb-text-1)] focus:outline-none sm:text-2xl"
              />

              <div class="mt-1.5 mb-5 flex flex-wrap items-center gap-2 text-xs text-[var(--nb-text-3)]">
                <span>{demoStore.activeNote.updatedAt}</span>
                <span>·</span>
                <span>{demoStore.activeNote.folderName}</span>
                {#each demoStore.activeNote.tags as tag}
                  <span
                    class="rounded-md bg-[var(--nb-accent-light)] px-1.5 py-0.5 font-medium text-[var(--nb-accent-text)]"
                  >
                    #{tag}
                  </span>
                {/each}
              </div>

              {#if demoStore.editorMode === 'preview'}
                <!-- svelte-ignore a11y_click_events_have_key_events -->
                <!-- svelte-ignore a11y_no_static_element_interactions -->
                <div
                  onclick={handlePreviewClick}
                  class="nb-prose"
                  style="font-size: calc(0.95rem * {demoStore.zoomLevel} / 100);"
                >
                  {@html renderedHtml}
                </div>
              {:else}
                <label for="sandbox-markdown-source" class="sr-only">Markdown source editor</label>
                <textarea
                  id="sandbox-markdown-source"
                  bind:this={editorTextareaEl}
                  value={demoStore.activeNote.content}
                  oninput={(e) => {
                    demoStore.activeNote &&
                      demoStore.updateNoteContent(
                        demoStore.activeNote.id,
                        (e.currentTarget as HTMLTextAreaElement).value,
                      );
                    updateCursorPos();
                  }}
                  onclick={updateCursorPos}
                  onkeyup={updateCursorPos}
                  rows={14}
                  style="font-size: calc(0.875rem * {demoStore.zoomLevel} / 100);"
                  class="min-h-[340px] w-full resize-none rounded-xl border border-[var(--nb-border-subtle)] bg-[var(--nb-input)] p-4 font-mono leading-relaxed text-[var(--nb-text-1)] focus:border-[var(--nb-accent)] focus:outline-none {demoStore.wordWrap
                    ? 'whitespace-pre-wrap'
                    : 'overflow-x-auto whitespace-pre'}"
                ></textarea>
              {/if}
            </div>
          {/if}
        </div>

        <!-- Authentic Status Bar -->
        <div
          class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--nb-border-subtle)] bg-[var(--nb-statusbar)] px-3.5 py-1.5 text-[11px] text-[var(--nb-text-2)]"
        >
          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-1 font-medium text-[var(--nb-accent-text)]">
              <Check class="h-3 w-3" aria-hidden="true" />
              <span>{demoStore.saveStatus === 'saving' ? 'Saving…' : 'Saved'}</span>
            </span>
            <span>{demoStore.activeWordCount} words</span>
            <span class="hidden sm:inline font-mono">
              Ln {cursorLine}, Col {cursorCol} ({demoStore.activeLineCount} lines)
            </span>
          </div>

          <div class="flex items-center gap-2">
            <div class="flex items-center gap-0.5 rounded-md border border-[var(--nb-border)] bg-[var(--nb-card)] px-1">
              <button
                type="button"
                onclick={() => demoStore.zoomOut()}
                class="p-1 hover:text-[var(--nb-text-1)]"
                aria-label="Zoom out"
              >
                <ZoomOut class="h-3 w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onclick={() => demoStore.resetZoom()}
                class="px-1.5 font-mono text-[11px] font-semibold hover:text-[var(--nb-text-1)]"
                title="Reset zoom to 100%"
              >
                {demoStore.zoomLevel}%
              </button>
              <button
                type="button"
                onclick={() => demoStore.zoomIn()}
                class="p-1 hover:text-[var(--nb-text-1)]"
                aria-label="Zoom in"
              >
                <ZoomIn class="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onclick={() => demoStore.toggleWordWrap()}
              class="inline-flex items-center gap-1 rounded-md border border-[var(--nb-border)] bg-[var(--nb-card)] px-2 py-0.5 font-mono text-[11px] hover:text-[var(--nb-text-1)]"
            >
              <TextWrap class="h-3 w-3" aria-hidden="true" />
              <span>Wrap: {demoStore.wordWrap ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .nb-prose :global(h1) {
    font-size: 1.5em;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0.75em 0 0.45em;
    color: var(--nb-text-1);
  }
  .nb-prose :global(h2) {
    font-size: 1.25em;
    font-weight: 700;
    letter-spacing: -0.015em;
    margin: 1.1em 0 0.4em;
    color: var(--nb-text-1);
  }
  .nb-prose :global(h3) {
    font-size: 1.08em;
    font-weight: 700;
    margin: 0.9em 0 0.35em;
    color: var(--nb-text-1);
  }
  .nb-prose :global(p) {
    line-height: 1.68;
    margin: 0.65em 0;
    color: var(--nb-text-2);
  }
  .nb-prose :global(strong) {
    color: var(--nb-text-1);
    font-weight: 700;
  }
  .nb-prose :global(ul),
  .nb-prose :global(ol) {
    margin: 0.65em 0;
    padding-left: 1.35em;
    color: var(--nb-text-2);
  }
  .nb-prose :global(ul) {
    list-style-type: disc;
  }
  .nb-prose :global(ol) {
    list-style-type: decimal;
  }
  .nb-prose :global(li) {
    margin: 0.3em 0;
    line-height: 1.6;
  }
  .nb-prose :global(li:has(.nb-task-checkbox)) {
    list-style: none;
    margin-left: -1.1em;
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
  }
  .nb-prose :global(.nb-task-checkbox) {
    margin-top: 0.32em;
    height: 15px;
    width: 15px;
    accent-color: var(--nb-accent);
    cursor: pointer;
    flex-shrink: 0;
  }
  .nb-prose :global(blockquote) {
    margin: 0.9em 0;
    padding: 0.6em 0.9em;
    border-left: 3px solid var(--nb-accent);
    background-color: var(--nb-accent-light);
    border-radius: 0 10px 10px 0;
    color: var(--nb-text-1);
  }
  .nb-prose :global(code) {
    font-family: var(--font-mono);
    font-size: 0.86em;
    padding: 0.12em 0.38em;
    border-radius: 6px;
    background-color: var(--nb-code-bg);
    color: var(--nb-accent-text);
  }
  .nb-prose :global(pre) {
    margin: 0.9em 0;
    padding: 0.85em 1em;
    border-radius: 12px;
    background-color: var(--nb-code-bg);
    border: 1px solid var(--nb-border);
    overflow-x: auto;
  }
  .nb-prose :global(pre code) {
    padding: 0;
    background: transparent;
    color: var(--nb-text-1);
    font-size: 0.84em;
    line-height: 1.55;
  }
  .nb-prose :global(table) {
    width: 100%;
    border-collapse: collapse;
    margin: 0.9em 0;
    font-size: 0.9em;
  }
  .nb-prose :global(th),
  .nb-prose :global(td) {
    border: 1px solid var(--nb-border);
    padding: 0.45em 0.7em;
    text-align: left;
  }
  .nb-prose :global(th) {
    background-color: var(--nb-sidebar);
    color: var(--nb-text-1);
    font-weight: 700;
  }
  .nb-prose :global(.nb-inline-highlight) {
    background-color: var(--nb-accent-light);
    color: var(--nb-text-1);
    padding: 0.05em 0.3em;
    border-radius: 4px;
  }
  .nb-prose :global(.nb-find-match) {
    background-color: #fde047;
    color: #111827;
    padding: 0 2px;
    border-radius: 3px;
  }
</style>
