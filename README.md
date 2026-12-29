![Notebox Website Banner](static/images/banners/social-header-1500x500.png)

# Notebox Website

Official interactive product website and live browser sandbox for **[Notebox](https://github.com/RetsardCo/Notebox)** (`v1.0.0`) — a local-first Windows desktop Markdown workspace built with Tauri 2, Rust, Svelte 5, SQLite FTS5, and AES-256-GCM encryption.

## Highlights

- **Interactive Three-Island Browser Sandbox**: Test folder/tag filtering, instant search (`Ctrl+K`), multi-tab editing, interactive checklists, in-note Find & Replace (`Ctrl+F`), `60%–200%` editor zoom, and a simulated AES-256-GCM lock/unlock flow (`"notebox"`).
- **Live 6-Theme & WCAG Contrast Engine**: Switch between all 6 Notebox palettes (`Lavender`, `Warm Paper`, `Ocean`, `Midnight`, `Forest`, `Sunset`) or test custom accent colors with live WCAG contrast ratio validation.
- **Installed vs. Portable Architecture Explorer**: Inspect the on-disk layout for both NSIS Installed Mode and Portable ZIP Mode.
- **Keyboard Shortcuts & SHA-256 Verifier**: Filterable 21-shortcut reference and copyable PowerShell `Get-FileHash` verification commands for the `v1.0.0` Windows releases.

## Stack

- **Framework**: SvelteKit 2 + Svelte 5 (Runes) + TypeScript
- **Styling**: Tailwind CSS v4 + custom theme CSS variables
- **Deployment**: `@sveltejs/adapter-static` configured for Vercel ([vercel.json](vercel.json))
- **Testing**: Vitest + `svelte-check`

## Development

```powershell
npm install
npm run dev
```

### Verification

```powershell
npm run check
npm test
npm run build
```

## License

MIT — see [LICENSE](LICENSE).
