# CLAUDE.md — FocTube

Git rules live in [GIT_SKILLS.md](GIT_SKILLS.md). Read both before working. The original product brief is [app-idea.md](app-idea.md).

## 1. Project overview
FocTube is a lightweight Chrome extension (Manifest V3) that lets users control their YouTube feed: what to see, what to avoid, and what to focus on. Clicking the toolbar icon opens a Chrome side panel (like the Claude browser extension) that holds the entire UI; there is no popup or separate options page.

Core philosophy: **minimal UI, meaningful control, 100% local processing, complete transparency.**

## 2. Product goals
- Master ON/OFF toggle. OFF = YouTube is untouched, preferences preserved.
- Shorts visibility toggle (must handle dynamically loaded Shorts).
- Content preferences: blocked and preferred categories, add/remove/edit.
- Focus modes: Normal, Coding, Focus, Learning. Modes never overwrite saved preferences.
- Themes: Light, Dark, System (persisted).
- Side panel sections: ON/OFF, mode, Shorts, content preferences, Appearance, About (version read from the manifest), Privacy, Terms (the last three are collapsible).

## 3. Technical architecture
Plain JavaScript (ES modules), no build step and no runtime dependencies until one is justified. UI and logic are separated.

| Module | Path | Responsibility |
|---|---|---|
| Side panel UI | `src/sidepanel/` | The whole UI, opened from the toolbar icon via `chrome.sidePanel` |
| Content scripts | `src/content/` | Observe YouTube's DOM (SPA navigation, lazy feed), apply filter results |
| Background worker | `src/background/` | Lifecycle, defaults on install, opens the side panel on icon click |
| Storage layer | `src/core/storage/` | Only code that touches `chrome.storage` |
| Filtering engine | `src/core/filter/` | Pure functions: item signals + prefs + mode -> show/hide |
| Focus modes | `src/core/modes/` | Mode definitions layered over (never mutating) prefs |
| Shared | `src/shared/` | Constants, helpers, theme utilities |

Rules:
- The filtering engine is pure (no DOM, no `chrome.*`) so it is unit-testable.
- Content scripts are thin: find feed items, extract signals, ask the engine, toggle a CSS class/attribute. Hiding is reversible; OFF removes everything FocTube added.
- Classification uses multiple signals (title, channel, description snippet/metadata where available, on-page category chips), not titles alone. All local, keyword/rule based.
- Handle YouTube's SPA: listen for `yt-navigate-finish` and use a throttled `MutationObserver`.

## 4. Folder structure
```
manifest.json
CLAUDE.md  GIT_SKILLS.md  app-idea.md  .gitmessage  .gitignore
assets/icons/
docs/            privacy, terms, architecture notes
src/{sidepanel,content,background,shared}/
src/core/{storage,filter,modes}/
tests/
```

## 5. Coding conventions
- ES modules, `const`/`let`, strict equality, small single-purpose functions.
- No inline scripts (MV3 CSP). No remote code, no `eval`.
- No new dependencies without a documented reason in the PR/commit.
- Storage keys and defaults are defined once in `src/shared/`.
- Never duplicate the version string; read `chrome.runtime.getManifest().version`.

## 6. UI/UX guidelines
- The side panel is a controller, not a dashboard. Order: branding, ON/OFF, mode, Shorts toggle, preferences, appearance, then collapsible About/Privacy/Terms. Layout must be fluid (the panel width is user-resizable).
- Progressive disclosure; no stats, graphs, or decoration.
- Theme via CSS custom properties; `prefers-color-scheme` for System. Verify all three themes.
- Subtle transitions only; respect `prefers-reduced-motion`. Keyboard accessible, labelled controls.

## 7. Privacy requirements (non-negotiable)
No backend, accounts, sync, analytics, tracking, external AI/APIs, or unnecessary network requests. Preferences live in `chrome.storage` locally. Minimal permissions: currently `storage`, `sidePanel` and host access to `https://www.youtube.com/*` only.
- Adding a permission, network call, or third-party code requires explicitly revisiting the local-only requirement with the user first.
- `docs/PRIVACY.md` and `docs/TERMS.md` must match the code and manifest; update them in the same commit as any change affecting data or permissions. Do not claim "never transmitted" beyond what the implementation guarantees (note that Chrome itself may sync `chrome.storage.sync`; we use `storage.local`).
- If something can't be done reliably without an external service, document the limitation instead.

## 8. Development workflow
1. Read this file and GIT_SKILLS.md. 2. Branch per GIT_SKILLS.md. 3. Small, atomic changes. 4. Test (below). 5. Update docs. 6. Conventional Commit.

Load the extension via `chrome://extensions` -> Developer mode -> Load unpacked -> this folder.

## 9. Testing expectations
- Unit tests for filter engine and mode layering (pure logic).
- Manual: ON/OFF (OFF fully restores YouTube), Shorts toggle incl. lazy-loaded and SPA navigation, all three themes, persistence across browser restart, mode switching leaves prefs intact.
- State what was and wasn't tested when finishing a change.

## 10. Instructions for future Claude Code sessions
- Do not implement features beyond the approved phase; ask when scope is unclear.
- Don't push, or change the remote, unless the user asks.
- Keep the UI minimal; resist adding features, settings, or dependencies.
- Keep docs in sync with code, and report test failures honestly.
