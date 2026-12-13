<p align="center"><img src="assets/icons/icon-128.png" alt="FocTube icon" width="96"></p>

# FocTube

A lightweight Chrome extension (Manifest V3) that gives you control over your YouTube feed. Minimal UI, local-first, no tracking.

## Status

Early development. Working today:
- Toolbar icon opens a side panel (like the Claude extension) with a master ON/OFF toggle, a mode selector (Normal, Coding, Focus, Learning) and a Hide Shorts toggle. Preferred and blocked category lists, a theme choice (light, dark, system), and About, Privacy and Terms sections.
- Hide Shorts removes Shorts shelves and entries from YouTube. Turning FocTube off restores YouTube.
- Settings persist locally in your browser.

- Category filtering: blocked categories are hidden. In Coding, Focus and Learning modes, videos outside the mode and your preferred categories are dimmed (hover to reveal). Matching uses local keyword rules over the title, channel and description snippet, so it is approximate and can miss or mis-flag videos.

Run the unit tests with `npm test` (Node 20+, no dependencies).

## Install (unpacked)

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and select this folder.
3. Pin FocTube, open YouTube, and click the icon to open the side panel.

## Privacy

FocTube runs entirely in your browser. It has no server, accounts, analytics or tracking, and makes no network requests of its own. Settings are stored with `chrome.storage.local`. Permissions: `storage`, `sidePanel` and access to `https://www.youtube.com/*`. See [docs/PRIVACY.md](docs/PRIVACY.md) and [docs/TERMS.md](docs/TERMS.md).

## Project layout

```
manifest.json
src/{sidepanel,content,background,shared}/
src/core/{storage,filter,modes}/
docs/  tests/  assets/icons/   (icon.svg is the source; run generate.py to rebuild PNGs)
```

## Contributing

Read [CLAUDE.md](CLAUDE.md) for architecture and conventions, and [GIT_SKILLS.md](GIT_SKILLS.md) for the Git workflow (Conventional Commits). The original brief is in [app-idea.md](app-idea.md).
