<p align="center"><img src="assets/icons/icon-128.png" alt="FocTube icon" width="96"></p>

# FocTube

A lightweight Chrome extension (Manifest V3) that gives you control over your YouTube feed. Minimal UI, local-first, no tracking.

## Status

Early development. Working today:
- Toolbar popup with a master ON/OFF toggle, a mode selector (Normal, Coding, Focus, Learning) and a Hide Shorts toggle. Light, dark and system themes follow the browser.
- Hide Shorts removes Shorts shelves and entries from YouTube. Turning FocTube off restores YouTube.
- Settings persist locally in your browser.

Planned: options page, content preferences (blocked and preferred categories), and focus-mode filtering. The mode selector currently saves your choice but does not filter yet.

## Install (unpacked)

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and select this folder.
3. Pin FocTube and open YouTube.

## Privacy

FocTube runs entirely in your browser. It has no server, accounts, analytics or tracking, and makes no network requests of its own. Settings are stored with `chrome.storage.local`. Permissions: `storage` and access to `https://www.youtube.com/*`. See [docs/PRIVACY.md](docs/PRIVACY.md) and [docs/TERMS.md](docs/TERMS.md).

## Project layout

```
manifest.json
src/{popup,options,content,background,shared}/
src/core/{storage,filter,modes}/
docs/  tests/  assets/icons/   (icon.svg is the source; run generate.py to rebuild PNGs)
```

## Contributing

Read [CLAUDE.md](CLAUDE.md) for architecture and conventions, and [GIT_SKILLS.md](GIT_SKILLS.md) for the Git workflow (Conventional Commits). The original brief is in [app-idea.md](app-idea.md).
