# GIT_SKILLS.md — FocTube Git Guide

Project context and architecture: [CLAUDE.md](CLAUDE.md).

## Workflow
- `main` is always loadable as an unpacked extension.
- Work on a short-lived branch; merge to `main` when it works and docs are updated.
- Never force-push `main`. Push only when the user asks.

## Branch naming
`<type>/<short-kebab-description>`, e.g. `feat/shorts-toggle`, `fix/spa-navigation`, `docs/privacy-policy`, `chore/icons`.

## Conventional Commits
Format: `<type>(<scope>): <description>`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
Scopes: `popup`, `options`, `content`, `background`, `storage`, `filter`, `modes`, `shared`, `manifest`, `privacy`, `docs`.

Rules: imperative mood, lowercase, no trailing period, subject <= 72 chars. Body explains *why*. Breaking changes use a `BREAKING CHANGE:` footer.

Examples:
- `chore: initialize project structure`
- `docs: add project development guidelines`
- `feat(popup): add master extension toggle`
- `feat(filter): implement shorts visibility`
- `fix(youtube): handle dynamically loaded feed items`

## Atomic commits
- One logical change per commit; it should build/load and not break other features.
- Don't mix refactors with features, or code with unrelated docs.
- Stage deliberately (`git add -p`); avoid `git add -A` blindly.
- Never commit secrets, `.env`, or build output.

## Commit message template
Configured in this repo: `git config commit.template .gitmessage` (file: [.gitmessage](.gitmessage)).

```
<type>(<scope>): <description>

<why this change was made>

[BREAKING CHANGE: <explanation>]
[Refs: #123]
```

## Review expectations
Before committing: review `git diff --staged`; confirm no unintended files; confirm no new permissions, network calls, or dependencies (or that they were approved); manual-test affected behavior.

## Documenting meaningful changes
Update in the same commit: `docs/PRIVACY.md` / `docs/TERMS.md` for any data, permission, or network change; `CLAUDE.md` for architecture or convention changes; `manifest.json` version bumps (SemVer) in a dedicated `chore(manifest)` commit.
