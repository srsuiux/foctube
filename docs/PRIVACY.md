# FocTube Privacy (draft — update with code)

Status: no features implemented yet; this describes the intended design and must be verified against the code before release.

- **What FocTube accesses:** the pages of `www.youtube.com` (feed item titles, channels and similar visible metadata) in order to show or hide items.
- **What it stores:** your settings (on/off, mode, Shorts toggle, preferred/blocked categories, theme).
- **Where:** locally in your browser via `chrome.storage.local`.
- **What leaves the browser:** nothing is sent by FocTube. It makes no network requests of its own and has no server.
- **Third parties:** none. No analytics, tracking, or external AI services.
- **Permissions:** `storage` (settings), `sidePanel` (show the FocTube panel); host access to `https://www.youtube.com/*`.
- **Caveat:** YouTube itself still receives your normal browsing activity, as it would without FocTube.
