export type ThemeId =
  | 'warm-paper'
  | 'midnight'
  | 'forest'
  | 'ocean'
  | 'lavender'
  | 'sunset';

export interface PaletteMeta {
  id: ThemeId;
  name: string;
  type: 'light' | 'dark';
  description: string;
  dots: string[];
  accent: string;
  bg: string;
  text: string;
  screenshot: string;
}

export const PALETTES: PaletteMeta[] = [
  {
    id: 'lavender',
    name: 'Lavender',
    type: 'light',
    description: 'A soft, creative lilac theme that stays easy on the eyes.',
    dots: ['#281438', '#8a4ef5', '#82659e', '#ece4f4', '#ffffff'],
    accent: '#8A4EF5',
    bg: '#FBF7FE',
    text: '#1E1233',
    screenshot: '/images/screenshots/theme-lavender.png',
  },
  {
    id: 'warm-paper',
    name: 'Warm Paper',
    type: 'light',
    description: 'A calm, parchment-inspired space for focused long-form writing.',
    dots: ['#fbf8f2', '#f3ede2', '#d7c3b0', '#c48137', '#2c221e'],
    accent: '#C48137',
    bg: '#FBF8F2',
    text: '#2C221E',
    screenshot: '/images/screenshots/theme-warm-paper.png',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    type: 'light',
    description: 'A clean and airy daylight palette with crisp coastal blues.',
    dots: ['#0c2338', '#0284c7', '#62809e', '#e2ecf5', '#ffffff'],
    accent: '#0284C7',
    bg: '#F0F5FA',
    text: '#0C2338',
    screenshot: '/images/screenshots/theme-ocean.png',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    type: 'dark',
    description: 'A sleek deep-slate dark workspace with high contrast and clarity.',
    dots: ['#f1f5f9', '#38bdf8', '#64748b', '#1c2633', '#121820'],
    accent: '#38BDF8',
    bg: '#121820',
    text: '#F1F5F9',
    screenshot: '/images/screenshots/theme-midnight.png',
  },
  {
    id: 'forest',
    name: 'Forest',
    type: 'dark',
    description: 'A refreshing deep-emerald palette built for late-night flow.',
    dots: ['#ecfdf5', '#10b981', '#689780', '#1a2e24', '#101c16'],
    accent: '#10B981',
    bg: '#101C16',
    text: '#ECFDF5',
    screenshot: '/images/screenshots/theme-forest.png',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    type: 'dark',
    description: 'A warm plum-and-amber dark theme with expressive contrast.',
    dots: ['#fdf2f4', '#f97316', '#d6a8b4', '#35252c', '#22181c'],
    accent: '#F97316',
    bg: '#22181C',
    text: '#FDF2F4',
    screenshot: '/images/screenshots/theme-sunset.png',
  },
];

export const RELEASE_INFO = {
  version: 'v1.0.0',
  repoUrl: 'https://github.com/RetsardCo/Notebox',
  releasePageUrl: 'https://github.com/RetsardCo/Notebox/releases/tag/v1.0.0',
  docsUrl: 'https://github.com/RetsardCo/Notebox/tree/main/docs',
  licenseUrl: 'https://github.com/RetsardCo/Notebox/blob/main/LICENSE',
  checksumsUrl: 'https://github.com/RetsardCo/Notebox/releases/download/v1.0.0/SHA256SUMS.txt',
  installer: {
    name: 'Windows Installer (NSIS)',
    filename: 'Notebox-1.0.0-win-x64-setup.exe',
    url: 'https://github.com/RetsardCo/Notebox/releases/download/v1.0.0/Notebox-1.0.0-win-x64-setup.exe',
    sha256: '87c19a3647456cee8b9811d065f16a792dd164955aeabe91377354cbc88d9f7b',
    badge: 'Recommended',
    summary: 'Per-user install in %LOCALAPPDATA%\\Notebox without admin rights.',
    bullets: [
      'No administrator privileges required',
      'Auto-bootstraps Edge WebView2 if missing',
      'Uninstalls binaries cleanly while keeping your vault intact',
    ],
  },
  portable: {
    name: 'Portable Edition (ZIP)',
    filename: 'Notebox-1.0.0-win-x64-portable.zip',
    url: 'https://github.com/RetsardCo/Notebox/releases/download/v1.0.0/Notebox-1.0.0-win-x64-portable.zip',
    sha256: '73717dfb9a4e18fb6dd5b1f866ac9d5989644e4e8023d531e042e29960cbe220',
    badge: 'Zero Install',
    summary: 'Self-contained folder for USB drives or isolated workspaces.',
    bullets: [
      'All vault files & WebView2 cache stay beside notebox.exe',
      'Activated by portable.flag — never touches Installed Mode data',
      'Guards against running inside read-only or protected folders',
    ],
  },
};

export interface ShortcutItem {
  keys: string[];
  action: string;
  category: 'Workspace' | 'Editing' | 'Navigation';
}

export const KEYBOARD_SHORTCUTS: ShortcutItem[] = [
  { keys: ['Ctrl', 'N'], action: 'Create a new note', category: 'Workspace' },
  { keys: ['Ctrl', 'T'], action: 'Open a new scratchpad tab', category: 'Workspace' },
  { keys: ['Ctrl', 'W'], action: 'Close active tab', category: 'Workspace' },
  { keys: ['Ctrl', 'S'], action: 'Save active note immediately', category: 'Workspace' },
  { keys: ['Ctrl', 'Shift', 'S'], action: 'Open export & print modal', category: 'Workspace' },
  { keys: ['Ctrl', 'P'], action: 'Print or save to PDF', category: 'Workspace' },
  { keys: ['Ctrl', ','], action: 'Open Settings', category: 'Workspace' },
  { keys: ['Ctrl', 'K'], action: 'Focus sidebar full-text search', category: 'Navigation' },
  { keys: ['Ctrl', '\\'], action: 'Toggle sidebar visibility', category: 'Navigation' },
  { keys: ['Ctrl', 'Shift', 'D'], action: 'Toggle light/dark theme', category: 'Navigation' },
  { keys: ['Ctrl', 'Shift', 'P'], action: 'Pin or unpin active note', category: 'Navigation' },
  { keys: ['Ctrl', 'Tab'], action: 'Switch to next tab', category: 'Navigation' },
  { keys: ['Ctrl', 'Shift', 'Tab'], action: 'Switch to previous tab', category: 'Navigation' },
  { keys: ['Ctrl', '+ / - / 0'], action: 'Zoom editor in, out, or reset', category: 'Navigation' },
  { keys: ['Ctrl', 'F'], action: 'Open in-note Find and Replace', category: 'Editing' },
  { keys: ['Ctrl', 'H'], action: 'Toggle Find and Replace bar', category: 'Editing' },
  { keys: ['Ctrl', '1 / 2 / 3'], action: 'Apply Heading 1, 2, or 3', category: 'Editing' },
  { keys: ['Ctrl', 'Shift', 'C'], action: 'Toggle interactive checklist', category: 'Editing' },
  { keys: ['Ctrl', 'Shift', 'K'], action: 'Insert fenced code block', category: 'Editing' },
  { keys: ['Ctrl', 'Shift', 'T'], action: 'Insert editable Markdown table', category: 'Editing' },
  { keys: ['Ctrl', 'Shift', 'I'], action: 'Import local image into vault', category: 'Editing' },
];

export interface DemoFolder {
  id: string;
  name: string;
}

export interface DemoNote {
  id: string;
  title: string;
  folderId: string;
  folderName: string;
  pinned: boolean;
  locked: boolean;
  passcode?: string;
  isTrash: boolean;
  updatedAt: string;
  tags: string[];
  content: string;
}

export const DEMO_FOLDERS: DemoFolder[] = [
  { id: 'product', name: 'Workspace' },
  { id: 'guides', name: 'Architecture' },
  { id: 'personal', name: 'Journal' },
];

export const INITIAL_DEMO_NOTES: DemoNote[] = [
  {
    id: 'welcome',
    title: 'Welcome to Notebox v1.0',
    folderId: 'product',
    folderName: 'Workspace',
    pinned: true,
    locked: false,
    isTrash: false,
    updatedAt: 'Today',
    tags: ['local-first', 'markdown'],
    content: `# Welcome to Notebox

A calm, **local-first desktop workspace** built with Tauri 2, Rust, Svelte 5, and SQLite FTS5.

- [x] Plain \`.md\` files stored directly on your machine
- [x] Three-island workspace with resizable panes & multi-tab restore
- [ ] Switch between all 6 themes above or test the accent color checker
- [ ] Try \`Ctrl+F\` inside this editor to find and highlight words

> Every note lives as portable Markdown on disk — zero accounts, zero cloud lock-in, zero telemetry.

\`\`\`powershell
# Verify your v1.0.0 Windows download in PowerShell
Get-FileHash .\\Notebox-1.0.0-win-x64-setup.exe -Algorithm SHA256
\`\`\``,
  },
  {
    id: 'checklist',
    title: 'v1.0.0 Launch Checklist',
    folderId: 'product',
    folderName: 'Workspace',
    pinned: true,
    locked: false,
    isTrash: false,
    updatedAt: 'Today',
    tags: ['release', 'windows'],
    content: `## Release Verification Matrix

Click any checkbox below — word counts and checklist filters update live:

- [x] Per-user NSIS installer (\`Notebox-1.0.0-win-x64-setup.exe\`)
- [x] Portable ZIP archive with isolated \`runtime-cache\\\`
- [x] SQLite FTS5 full-text index & image paste to \`.assets/images/\`
- [x] AES-256-GCM note encryption with 96-bit random nonces
- [ ] Export this note to Markdown, HTML, or Print/PDF`,
  },
  {
    id: 'encrypted-spec',
    title: 'Private Recovery Keys (Locked)',
    folderId: 'guides',
    folderName: 'Architecture',
    pinned: false,
    locked: true,
    passcode: 'notebox',
    isTrash: false,
    updatedAt: 'Yesterday',
    tags: ['security', 'aes-256'],
    content: `## Encrypted Note Unlocked

In the desktop app, locked notes are encrypted at rest with **AES-256-GCM** using a cryptographically random 96-bit nonce (\`OsRng\`) per save.

- [x] Password hash salted with SHA-256
- [x] Encrypted payload never indexed in plain-text FTS5 while locked
- [x] Instant re-lock when switching away or closing the vault`,
  },
  {
    id: 'storage-arch',
    title: 'Plain-File Vault Layout',
    folderId: 'guides',
    folderName: 'Architecture',
    pinned: false,
    locked: false,
    isTrash: false,
    updatedAt: '2d ago',
    tags: ['sqlite', 'local-first'],
    content: `## Transparent Storage Architecture

Notebox separates your human-readable Markdown from fast local indexing:

1. **Notes**: Stored as standard \`.md\` files inside your vault folder
2. **Images**: Copied into \`.assets/images/{note_id}/\` on paste or drag-and-drop
3. **Search Index**: \`.notebox/notebox.db\` powers instant SQLite FTS5 queries
4. **Session State**: \`.notebox/session.json\` restores open tabs, pane widths, and custom colors`,
  },
  {
    id: 'morning-notes',
    title: 'Reading & Writing Notes',
    folderId: 'personal',
    folderName: 'Journal',
    pinned: false,
    locked: false,
    isTrash: false,
    updatedAt: '4d ago',
    tags: ['markdown'],
    content: `## Distraction-Free Focus

TipTap 3 formatting keeps your hands on the keyboard:

- **Bold**, *italic*, ~~strikethrough~~, and ==highlight==
- Tables, code fences, blockquotes, and interactive task lists
- Adjust editor zoom (\`60%–200%\`) or toggle \`Wrap: On/Off\` from the status bar below`,
  },
];

export const VAULT_LAYOUTS = {
  installed: {
    label: 'Installed Mode (NSIS)',
    root: '%LOCALAPPDATA%\\NoteboxData\\',
    summary:
      'Default per-user location with automatic detection and journaled rollback migration from legacy Documents\\Notebox vaults.',
    tree: [
      { path: 'config.json', note: 'Vault location pointer & active mode' },
      { path: 'vault\\', note: 'Plain .md files organized by folder' },
      { path: 'vault\\.assets\\images\\', note: 'Pasted & imported local images per note' },
      { path: 'vault\\.notebox\\notebox.db', note: 'SQLite FTS5 full-text search & metadata index' },
      { path: 'vault\\.notebox\\session.json', note: 'Open tabs, pane widths, theme & custom colors' },
    ],
  },
  portable: {
    label: 'Portable Mode (ZIP)',
    root: '<portable_dir>\\',
    summary:
      'Triggered automatically when portable.flag sits beside notebox.exe. Zero registry or %LOCALAPPDATA% footprint.',
    tree: [
      { path: 'notebox.exe', note: 'Self-contained Tauri 2 + Rust desktop binary' },
      { path: 'portable.flag', note: 'Activates isolated Portable Mode' },
      { path: 'vault\\', note: 'Markdown notes, .assets\\images\\, and .notebox\\' },
      { path: 'runtime-cache\\', note: 'Isolated Edge WebView2 profile & cache' },
    ],
  },
};
