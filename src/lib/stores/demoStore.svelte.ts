import {
  DEMO_FOLDERS,
  INITIAL_DEMO_NOTES,
  type DemoNote,
  type ThemeId,
} from '$lib/data/notebox';
import {
  contrastRatio,
  ensureAccessibleFgForBg,
  hexToRgba,
  mixHex,
  parseHexColor,
  pickAccessibleContrast,
} from '$lib/utils/contrast';
import { clampZoom, resetZoom as resetZoomValue, zoomIn, zoomOut } from '$lib/utils/zoom';

export type SmartView = 'all' | 'pinned' | 'checklists' | 'trash';
export type SortOption = 'updated' | 'title';
export type EditorMode = 'preview' | 'markdown';
export type MobilePane = 'sidebar' | 'notes' | 'editor';

const STORAGE_KEY = 'notebox-website:sandbox-v1';

const THEME_BASES: Record<
  ThemeId,
  {
    isDark: boolean;
    bg: string;
    surface: string;
    text: string;
    defaultAccent: string;
  }
> = {
  lavender: {
    isDark: false,
    bg: '#FBF7FE',
    surface: '#FFFFFF',
    text: '#1E1233',
    defaultAccent: '#793DE3',
  },
  'warm-paper': {
    isDark: false,
    bg: '#FBF8F2',
    surface: '#FFFFFF',
    text: '#2C221E',
    defaultAccent: '#C48137',
  },
  ocean: {
    isDark: false,
    bg: '#F0F5FA',
    surface: '#FFFFFF',
    text: '#0C2338',
    defaultAccent: '#0284C7',
  },
  midnight: {
    isDark: true,
    bg: '#121820',
    surface: '#1F2A38',
    text: '#F1F5F9',
    defaultAccent: '#38BDF8',
  },
  forest: {
    isDark: true,
    bg: '#101C16',
    surface: '#1D3328',
    text: '#ECFDF5',
    defaultAccent: '#10B981',
  },
  sunset: {
    isDark: true,
    bg: '#22181C',
    surface: '#3A2730',
    text: '#FDF2F4',
    defaultAccent: '#F97316',
  },
};

function cloneInitialNotes(): DemoNote[] {
  return INITIAL_DEMO_NOTES.map((n) => ({ ...n, tags: [...n.tags] }));
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function hasChecklistItems(content: string): boolean {
  return /^\s*[-*]\s+\[[ xX]\]/m.test(content);
}

export function stripMarkdownPreview(content: string): string {
  return content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[-*]\s+\[[ xX]\]\s*/g, '')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

interface PersistedSandbox {
  notes: DemoNote[];
  openTabIds: string[];
  activeNoteId: string | null;
  theme: ThemeId;
  customAccent: string | null;
  wordWrap: boolean;
  zoomLevel: number;
}

export class DemoSandboxStore {
  notes = $state<DemoNote[]>(cloneInitialNotes());
  openTabIds = $state<string[]>(['welcome', 'checklist']);
  activeNoteId = $state<string | null>('welcome');

  activeSmartView = $state<SmartView>('all');
  activeFolderId = $state<string | null>(null);
  activeTag = $state<string | null>(null);
  searchQuery = $state<string>('');
  sortBy = $state<SortOption>('updated');

  theme = $state<ThemeId>('warm-paper');
  customAccent = $state<string | null>(null);
  wordWrap = $state<boolean>(true);
  zoomLevel = $state<number>(100);
  sidebarCollapsed = $state<boolean>(false);
  editorMode = $state<EditorMode>('preview');
  mobilePane = $state<MobilePane>('editor');

  findOpen = $state<boolean>(false);
  findQuery = $state<string>('');
  replaceQuery = $state<string>('');
  saveStatus = $state<'saved' | 'saving'>('saved');

  unlockedIds = $state<string[]>([]);
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private hydrated = false;

  folders = DEMO_FOLDERS;

  filteredNotes = $derived.by(() => {
    const q = this.searchQuery.trim().toLowerCase();
    let list = this.notes.filter((note) => {
      if (this.activeSmartView === 'trash') {
        if (!note.isTrash) return false;
      } else {
        if (note.isTrash) return false;
        if (this.activeSmartView === 'pinned' && !this.activeFolderId && !this.activeTag && !q) {
          if (!note.pinned) return false;
        }
        if (this.activeSmartView === 'checklists' && !this.activeFolderId && !this.activeTag && !q) {
          if (!hasChecklistItems(note.content)) return false;
        }
      }

      if (this.activeFolderId && note.folderId !== this.activeFolderId) {
        return false;
      }
      if (this.activeTag && !note.tags.includes(this.activeTag)) {
        return false;
      }
      if (q) {
        const haystack = `${note.title} ${note.folderName} ${note.tags.join(' ')} ${note.locked ? '' : note.content}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (this.sortBy === 'title') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list = [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    }
    return list;
  });

  openTabs = $derived.by(() =>
    this.openTabIds
      .map((id) => this.notes.find((n) => n.id === id))
      .filter((n): n is DemoNote => Boolean(n)),
  );

  activeNote = $derived.by(
    () => this.notes.find((n) => n.id === this.activeNoteId) ?? null,
  );

  isActiveLocked = $derived.by(() => {
    const note = this.activeNote;
    if (!note || !note.locked) return false;
    return !this.unlockedIds.includes(note.id);
  });

  allTags = $derived.by(() => {
    const counts = new Map<string, number>();
    for (const note of this.notes) {
      if (note.isTrash) continue;
      for (const t of note.tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  });

  counts = $derived.by(() => {
    const active = this.notes.filter((n) => !n.isTrash);
    return {
      all: active.length,
      pinned: active.filter((n) => n.pinned).length,
      checklists: active.filter((n) => hasChecklistItems(n.content)).length,
      trash: this.notes.filter((n) => n.isTrash).length,
    };
  });

  activeWordCount = $derived.by(() => {
    const note = this.activeNote;
    if (!note || this.isActiveLocked) return 0;
    return countWords(note.content);
  });

  activeLineCount = $derived.by(() => {
    const note = this.activeNote;
    if (!note || this.isActiveLocked) return 1;
    return Math.max(1, note.content.split('\n').length);
  });

  findMatchesCount = $derived.by(() => {
    const note = this.activeNote;
    const q = this.findQuery.trim();
    if (!note || !q || this.isActiveLocked) return 0;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matches = note.content.match(new RegExp(escaped, 'gi'));
    return matches ? matches.length : 0;
  });

  accentDiagnostics = $derived.by(() => {
    const base = THEME_BASES[this.theme];
    const activeAccent = this.customAccent ?? base.defaultAccent;
    const buttonContrastText = pickAccessibleContrast(activeAccent);
    const buttonRatio = contrastRatio(buttonContrastText, activeAccent);
    const accentTextColor = ensureAccessibleFgForBg(activeAccent, base.bg, 4.5);
    const accentOnBgRatio = contrastRatio(activeAccent, base.bg);
    const resolvedAccentTextRatio = contrastRatio(accentTextColor, base.bg);

    return {
      isDarkTheme: base.isDark,
      activeAccent,
      buttonContrastText,
      buttonRatio: Number(buttonRatio.toFixed(2)),
      accentTextColor,
      rawAccentOnBgRatio: Number(accentOnBgRatio.toFixed(2)),
      resolvedAccentTextRatio: Number(resolvedAccentTextRatio.toFixed(2)),
      isCustom: Boolean(this.customAccent),
      cssVars: this.customAccent
        ? {
            '--nb-accent': activeAccent,
            '--nb-accent-light': hexToRgba(activeAccent, base.isDark ? 0.18 : 0.14),
            '--nb-accent-text': accentTextColor,
            '--nb-accent-contrast': buttonContrastText,
            '--nb-border-card-active': activeAccent,
            '--nb-sidebar-active': hexToRgba(activeAccent, base.isDark ? 0.18 : 0.15),
            '--nb-card-active': mixHex(base.surface, activeAccent, base.isDark ? 0.22 : 0.14),
          }
        : null,
    };
  });

  hydrate() {
    if (this.hydrated || typeof window === 'undefined') return;
    this.hydrated = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedSandbox>;
        if (Array.isArray(parsed.notes) && parsed.notes.length > 0) {
          this.notes = parsed.notes;
        }
        if (Array.isArray(parsed.openTabIds)) {
          const validIds = parsed.openTabIds.filter((id) =>
            this.notes.some((n) => n.id === id),
          );
          this.openTabIds = validIds.length > 0 ? validIds : [this.notes[0].id];
        }
        if (typeof parsed.activeNoteId === 'string' && this.notes.some((n) => n.id === parsed.activeNoteId)) {
          this.activeNoteId = parsed.activeNoteId;
        }
        if (parsed.theme && parsed.theme in THEME_BASES) {
          this.theme = parsed.theme;
        }
        if (typeof parsed.customAccent === 'string') {
          this.customAccent = parseHexColor(parsed.customAccent);
        }
        if (typeof parsed.wordWrap === 'boolean') {
          this.wordWrap = parsed.wordWrap;
        }
        if (typeof parsed.zoomLevel === 'number') {
          this.zoomLevel = clampZoom(parsed.zoomLevel);
        }
      }
    } catch {
      // Ignore malformed storage and keep clean defaults
    }
  }

  private persist() {
    if (typeof window === 'undefined') return;
    this.saveStatus = 'saving';
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      try {
        const payload: PersistedSandbox = {
          notes: this.notes,
          openTabIds: this.openTabIds,
          activeNoteId: this.activeNoteId,
          theme: this.theme,
          customAccent: this.customAccent,
          wordWrap: this.wordWrap,
          zoomLevel: this.zoomLevel,
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore quota errors
      }
      this.saveStatus = 'saved';
    }, 180);
  }

  selectSmartView(view: SmartView) {
    this.activeSmartView = view;
    this.activeFolderId = null;
    this.activeTag = null;
    this.searchQuery = '';
    this.mobilePane = 'notes';
  }

  selectFolder(folderId: string) {
    this.activeSmartView = 'all';
    this.activeFolderId = folderId;
    this.activeTag = null;
    this.searchQuery = '';
    this.mobilePane = 'notes';
  }

  selectTag(tag: string) {
    this.activeSmartView = 'all';
    this.activeFolderId = null;
    this.activeTag = this.activeTag === tag ? null : tag;
    this.searchQuery = '';
    this.mobilePane = 'notes';
  }

  openNote(noteId: string) {
    if (!this.openTabIds.includes(noteId)) {
      this.openTabIds = [...this.openTabIds, noteId];
    }
    this.activeNoteId = noteId;
    this.mobilePane = 'editor';
    this.persist();
  }

  closeTab(noteId: string) {
    const idx = this.openTabIds.indexOf(noteId);
    if (idx === -1) return;
    const nextTabs = this.openTabIds.filter((id) => id !== noteId);
    this.openTabIds = nextTabs;
    if (this.activeNoteId === noteId) {
      this.activeNoteId = nextTabs[idx] ?? nextTabs[idx - 1] ?? null;
    }
    this.persist();
  }

  createNote(scratchpad = false) {
    const id = `note-${Date.now()}`;
    const folder =
      this.folders.find((f) => f.id === this.activeFolderId) ?? this.folders[0];
    const count = this.notes.length + 1;
    const title = scratchpad ? `Scratchpad ${count}` : `Untitled Note ${count}`;
    const newNote: DemoNote = {
      id,
      title,
      folderId: folder.id,
      folderName: folder.name,
      pinned: false,
      locked: false,
      isTrash: false,
      updatedAt: 'Just now',
      tags: ['draft'],
      content: `# ${title}\n\nStart writing in **Markdown** or add a checklist:\n\n- [ ] Capture your idea\n- [ ] Try switching themes above\n`,
    };
    this.notes = [newNote, ...this.notes];
    this.openTabIds = [...this.openTabIds, id];
    this.activeNoteId = id;
    this.editorMode = 'markdown';
    this.mobilePane = 'editor';
    this.persist();
  }

  togglePin(noteId: string) {
    this.notes = this.notes.map((n) =>
      n.id === noteId ? { ...n, pinned: !n.pinned } : n,
    );
    this.persist();
  }

  moveToTrash(noteId: string) {
    this.notes = this.notes.map((n) =>
      n.id === noteId ? { ...n, isTrash: true, pinned: false } : n,
    );
    this.closeTab(noteId);
    this.persist();
  }

  restoreFromTrash(noteId: string) {
    this.notes = this.notes.map((n) =>
      n.id === noteId ? { ...n, isTrash: false } : n,
    );
    this.persist();
  }

  updateNoteTitle(noteId: string, title: string) {
    this.notes = this.notes.map((n) =>
      n.id === noteId ? { ...n, title, updatedAt: 'Just now' } : n,
    );
    this.persist();
  }

  updateNoteContent(noteId: string, content: string) {
    this.notes = this.notes.map((n) =>
      n.id === noteId ? { ...n, content, updatedAt: 'Just now' } : n,
    );
    this.persist();
  }

  toggleChecklistAtOccurrence(noteId: string, occurrenceIndex: number) {
    const note = this.notes.find((n) => n.id === noteId);
    if (!note) return;
    let seen = 0;
    const updated = note.content.replace(
      /^(\s*[-*]\s+\[)([ xX])(\])/gm,
      (full, prefix, mark, suffix) => {
        if (seen === occurrenceIndex) {
          seen += 1;
          const nextMark = mark === ' ' ? 'x' : ' ';
          return `${prefix}${nextMark}${suffix}`;
        }
        seen += 1;
        return full;
      },
    );
    this.updateNoteContent(noteId, updated);
  }

  unlockNote(noteId: string, password: string): boolean {
    const note = this.notes.find((n) => n.id === noteId);
    if (!note) return false;
    const expected = note.passcode ?? 'notebox';
    if (password === expected) {
      if (!this.unlockedIds.includes(noteId)) {
        this.unlockedIds = [...this.unlockedIds, noteId];
      }
      return true;
    }
    return false;
  }

  lockNote(noteId: string) {
    this.unlockedIds = this.unlockedIds.filter((id) => id !== noteId);
  }

  replaceAllMatches(): number {
    const note = this.activeNote;
    const q = this.findQuery.trim();
    if (!note || !q || this.isActiveLocked) return 0;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');
    const matches = note.content.match(regex);
    if (!matches || matches.length === 0) return 0;
    const replaced = note.content.replace(regex, this.replaceQuery);
    this.updateNoteContent(note.id, replaced);
    return matches.length;
  }

  setTheme(theme: ThemeId) {
    this.theme = theme;
    this.persist();
  }

  setCustomAccent(hex: string | null) {
    if (hex === null) {
      this.customAccent = null;
      this.persist();
      return;
    }
    const parsed = parseHexColor(hex);
    if (parsed) {
      this.customAccent = parsed;
      this.persist();
    }
  }

  toggleWordWrap() {
    this.wordWrap = !this.wordWrap;
    this.persist();
  }

  zoomIn() {
    this.zoomLevel = zoomIn(this.zoomLevel);
    this.persist();
  }

  zoomOut() {
    this.zoomLevel = zoomOut(this.zoomLevel);
    this.persist();
  }

  resetZoom() {
    this.zoomLevel = resetZoomValue();
    this.persist();
  }

  resetDemoVault() {
    this.notes = cloneInitialNotes();
    this.openTabIds = ['welcome', 'checklist'];
    this.activeNoteId = 'welcome';
    this.activeSmartView = 'all';
    this.activeFolderId = null;
    this.activeTag = null;
    this.searchQuery = '';
    this.theme = 'warm-paper';
    this.customAccent = null;
    this.wordWrap = true;
    this.zoomLevel = 100;
    this.findOpen = false;
    this.findQuery = '';
    this.replaceQuery = '';
    this.unlockedIds = [];
    this.editorMode = 'preview';
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
  }
}

export const demoStore = new DemoSandboxStore();
