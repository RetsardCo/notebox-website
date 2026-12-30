import { beforeEach, describe, expect, it } from 'vitest';
import { DemoSandboxStore } from './demoStore.svelte';

describe('DemoSandboxStore', () => {
  let store: DemoSandboxStore;

  beforeEach(() => {
    store = new DemoSandboxStore();
  });

  it('filters notes by search query and hides locked note content from search when locked', () => {
    store.searchQuery = 'SQLite';
    const titles = store.filteredNotes.map((n) => n.title);
    expect(titles).toContain('Welcome to Notebox v1.0');
    expect(titles).toContain('Plain-File Vault Layout');

    // Locked note's encrypted body should not leak into plain-text search
    store.searchQuery = 'salted with SHA-256';
    expect(store.filteredNotes).toHaveLength(0);
  });

  it('toggles checklists at the exact occurrence index', () => {
    store.toggleChecklistAtOccurrence('welcome', 2);
    const note = store.notes.find((n) => n.id === 'welcome');
    expect(note?.content).toContain('- [x] Switch between all 6 themes above');
  });

  it('manages open tabs, note creation, and trash/restore lifecycle', () => {
    const initialCount = store.notes.length;
    store.createNote(true);
    expect(store.notes.length).toBe(initialCount + 1);
    const createdId = store.activeNoteId!;
    expect(store.openTabIds).toContain(createdId);

    store.moveToTrash(createdId);
    expect(store.openTabIds).not.toContain(createdId);
    expect(store.counts.trash).toBe(1);

    store.restoreFromTrash(createdId);
    expect(store.counts.trash).toBe(0);
  });

  it('defaults to warm-paper theme and restores warm-paper on reset', () => {
    expect(store.theme).toBe('warm-paper');
    store.setTheme('midnight');
    expect(store.theme).toBe('midnight');
    store.resetDemoVault();
    expect(store.theme).toBe('warm-paper');
  });

  it('locks and unlocks encrypted notes with the demo passphrase', () => {
    store.openNote('encrypted-spec');
    expect(store.isActiveLocked).toBe(true);

    expect(store.unlockNote('encrypted-spec', 'wrong')).toBe(false);
    expect(store.isActiveLocked).toBe(true);

    expect(store.unlockNote('encrypted-spec', 'notebox')).toBe(true);
    expect(store.isActiveLocked).toBe(false);

    store.lockNote('encrypted-spec');
    expect(store.isActiveLocked).toBe(true);
  });
});
