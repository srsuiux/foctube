# Project: FocTube — YouTube Feed Controller

## 1. Project Overview

Build **FocTube**, a lightweight Chrome extension that gives users control over their YouTube browsing experience.

The goal is simple: let users decide what they want to see on YouTube, what they want to avoid, and what kind of content they want to focus on.

FocTube should operate directly from the Chrome browser toolbar. Users should be able to click the extension icon, open its compact popup, and turn the extension on or off or adjust their preferences.

The experience should be similar to the convenience of the Claude Code browser extension: accessible from the browser toolbar, quick to open, and easy to operate without navigating to a separate dashboard.

**Core philosophy: Minimal UI, meaningful control, 100% local processing, and complete transparency.**

## 2. Product Identity

- Product name: FocTube
- Product type: Chrome Extension
- Browser standard: Chrome Manifest V3
- Primary platform: YouTube
- Data architecture: Local-first, with all extension functionality operating locally.
- Interface: Compact browser-toolbar popup.
- Theme support: Light, Dark, and System.

## 3. User Experience and Interface

### 3.1 Browser Toolbar Integration

FocTube should live alongside other Chrome extensions in the browser toolbar.

When the user clicks the FocTube extension icon:
- Open a compact popup.
- Show the current extension status.
- Provide a prominent ON/OFF toggle.
- Provide quick access to content preferences and focus modes.
- Allow users to access settings and product information.

The popup should feel like a small controller, not a full application dashboard.

Avoid unnecessary navigation, excessive text, complicated menus, and information-heavy screens.

### 3.2 Main Popup Interface

The main popup should prioritize the following:

1. FocTube branding.
2. Master ON/OFF toggle.
3. Current focus mode.
4. Shorts visibility toggle.
5. Quick access to content preferences.
6. Settings access.

Keep the most frequently used controls immediately accessible.

Use progressive disclosure: show advanced settings only when the user needs them.

### 3.3 Visual Design

Design principles:
- Minimal and clean.
- Modern, polished, and lightweight.
- Consistent spacing and typography.
- Clear visual hierarchy.
- Subtle transitions and animations.
- Simple icons with recognizable meanings.
- No unnecessary cards, graphs, statistics, or decorative elements.

Support three appearance modes:

- **Light:** Clean light interface.
- **Dark:** Comfortable dark interface.
- **System:** Automatically follow the operating system/browser color preference.

The selected theme should persist across sessions.

The UI must remain usable and visually consistent across all three themes.

## 4. Core Features

### 4.1 Master ON/OFF Controller

The extension must have a master toggle.

When OFF:
- Disable FocTube's filtering behavior.
- Restore YouTube's normal feed visibility.
- Preserve all saved preferences.

When ON:
- Apply the user's configured content preferences.
- Apply the selected focus mode.
- Apply Shorts visibility preferences.

The extension should not modify YouTube when disabled.

### 4.2 Shorts Visibility

Allow users to show or hide YouTube Shorts.

- Provide a simple toggle.
- Apply the setting to relevant YouTube feed sections.
- Handle dynamically loaded Shorts.
- Persist the preference locally.

### 4.3 Content Preferences

Allow users to define content they like and dislike.

Examples of unwanted categories:
- Comedy
- Sad or depressing content
- Crime-related content
- Other personally unwanted categories.

Examples of preferred categories:
- Programming
- Software development
- Computer science
- Technology
- Educational content
- Ambient music
- Coding and focus music.

Users should be able to add, remove, and modify preferences.

Filtering should be designed to support multiple classification signals rather than relying exclusively on video titles.

### 4.4 Focus Modes

Provide simple, customizable modes:

- **Normal:** Apply regular content preferences.
- **Coding:** Prioritize programming, development, and coding-related music.
- **Focus:** Prioritize ambient, instrumental, and concentration music.
- **Learning:** Prioritize educational and technical content.

Users should be able to switch modes quickly from the popup.

Focus modes should not overwrite permanent content preferences.

## 5. Settings and Product Information

Keep settings organized and minimal.

Include the following sections:

### Appearance
- Light
- Dark
- System

### Preferences
- Content categories.
- Blocked categories.
- Preferred categories.
- Shorts visibility.

### About FocTube
Display accurate product information:
- Extension name.
- Current installed version.
- Short product description.
- Developer/project information, when available.
- Links to relevant documentation, when available.

The displayed version must come from the actual extension manifest, not a manually duplicated version string.

### Privacy and Data Collection

Privacy and transparency are fundamental product requirements.

FocTube is intended to be 100% local.

The extension must:
- Process feed filtering locally in the browser.
- Store user preferences locally using Chrome storage.
- Avoid sending browsing history or YouTube activity to external servers.
- Avoid analytics and tracking.
- Avoid third-party data collection.
- Avoid external AI APIs or cloud classification services.
- Avoid collecting or transmitting personal information.

Do not introduce external services or network-dependent functionality without explicitly revisiting the local-only requirement.

Provide a clear privacy section explaining:
- What data FocTube accesses.
- What information it stores.
- Where the information is stored.
- What information leaves the browser.
- Whether any third-party services are involved.

Be precise and transparent. Do not claim that data is never transmitted unless the implementation actually guarantees it.

### Terms of Use

Include a simple Terms of Use section.

The terms must accurately reflect the actual functionality and limitations of the extension.

Do not invent legal guarantees, certifications, or privacy claims.

Keep the terms understandable and concise.

## 6. Privacy-First Architecture

The most important architectural requirement is that FocTube operates locally.

Design the application around these principles:

1. No backend server.
2. No user accounts.
3. No cloud synchronization.
4. No analytics.
5. No tracking.
6. No external AI APIs.
7. No unnecessary network requests.
8. Local preference storage.
9. Local feed processing.
10. Minimal Chrome permissions.

All features must work without requiring an external service.

If a feature cannot be implemented reliably without an external service, document that limitation instead of silently introducing a dependency.

The privacy documentation must reflect the actual implementation, including Chrome permissions and any unavoidable browser interactions.

## 7. Technical Architecture

Use Chrome Manifest V3.

Organize the project into clearly separated modules.

Suggested responsibilities:

- Popup UI: Browser-toolbar controller.
- Options/settings UI: User preferences and product information.
- Content scripts: YouTube feed interaction and filtering.
- Background service worker: Extension lifecycle and coordination, where needed.
- Storage layer: Local preferences and settings.
- Filtering engine: Content classification and preference evaluation.
- Focus mode manager: Mode-specific filtering rules.
- Shared utilities: Common functions and constants.

The architecture should support future features without requiring major restructuring.

Account for YouTube's dynamically rendered DOM and single-page navigation.

Avoid unnecessarily broad permissions.

## 8. Development Documentation

Before implementing application functionality, establish the project structure and documentation.

Create:

### `CLAUDE.md`

Include:
- Project overview.
- Product goals.
- Technical architecture.
- Folder structure.
- Coding conventions.
- UI/UX guidelines.
- Privacy requirements.
- Development workflow.
- Testing expectations.
- Instructions for future Claude Code sessions.

Reference `GIT_SKILLS.md`.

### `GIT_SKILLS.md`

Include:
- Git workflow.
- Branching conventions.
- Conventional Commits.
- Atomic commit guidelines.
- Commit message templates.
- Change review expectations.
- Rules for documenting meaningful changes.

Reference `CLAUDE.md`.

Use the standard Conventional Commits format:

`<type>(<scope>): <description>`

Examples:
- `chore: initialize project structure`
- `docs: add project development guidelines`
- `feat(popup): add master extension toggle`
- `feat(filter): implement shorts visibility`
- `fix(youtube): handle dynamically loaded feed items`

Configure the Git commit message template using a dedicated template file.

## 9. Initial Git Setup

Before feature development:

1. Analyze the requirements.
2. Design the project architecture.
3. Create the folder structure.
4. Create `CLAUDE.md`.
5. Create `GIT_SKILLS.md`.
6. Link the documentation files.
7. Create the `.gitignore`.
8. Initialize a local Git repository.
9. Configure the Git commit message template.
10. Make meaningful local commits.

Do not create or connect a GitHub repository.

I will provide the GitHub URL later. Keep the project entirely local until then.

## 10. Development and Quality Standards

- Keep the interface minimal.
- Follow consistent coding conventions.
- Keep UI and business logic separate.
- Avoid unnecessary dependencies.
- Do not introduce unnecessary permissions.
- Keep privacy requirements enforceable through architecture.
- Test filtering against YouTube's dynamic feed behavior.
- Test light, dark, and system themes.
- Test persistence across browser restarts.
- Test ON/OFF behavior.
- Maintain accurate version information.
- Keep privacy and terms documentation synchronized with actual code.

## 11. Initial Execution Scope

**IMPORTANT: Do not implement the actual extension features yet.**

For the first phase, only:

1. Analyze the product requirements.
2. Design the architecture.
3. Establish the folder structure.
4. Create the project documentation.
5. Configure Git.
6. Initialize the local repository.
7. Commit the initial setup.

At the end, provide:
- Architecture overview.
- Folder structure.
- Documentation created.
- Git configuration.
- List of local commits.
- Any architectural decisions or unresolved questions.

Wait for approval before starting feature implementation.

---

## 12. Product Philosophy

FocTube should follow three principles:

**Control:** Users decide what they see.

**Simplicity:** The extension should be easy enough to operate without thinking about it.

**Transparency:** Everything happens locally, and users should always understand what the extension accesses and stores.

The ultimate goal is not to build another complicated productivity application. It is to build a small, reliable browser companion that makes YouTube a more intentional place to spend time.