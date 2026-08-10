# Project Guidance

## Project Continuity

- Current phase: early documentation and visual concept for a general-user-oriented Paseo distribution experience.
- Current objective: make the repository understandable from GitHub without implying that it contains a runnable application.
- Repository contents are intentionally small: `README.md`, `docs/PROJECT_VISION.ko.md`, `docs/design-brief.md`, `assets/paseo-calm-focus-reskin.png`, and `LICENSE`.
- Upstream reference is `getpaseo/paseo`; this repository is independent and must not imply official affiliation.
- Preserve licensing clarity: original repository content is MIT, while any future Paseo source integration must respect Paseo's AGPL-3.0-or-later obligations.
- Keep Korean text encoded as UTF-8. On Windows PowerShell, use `Get-Content -Encoding utf8 <path>` when reviewing Korean Markdown.

## Workflows

- For document-only edits, validate with `git diff --check` and inspect the rendered Markdown intent manually.
- There is currently no package manager setup, runnable app, build command, or automated test suite in this repository.
- If app source is added later, update this file with exact setup, run, lint, test, and build commands.

## Handoff

- Recently updated: `README.md` now includes a `지금 여기` section that explains the repository's current state, key files, and best contribution path.
- Next useful actions: add issue templates, contribution guidance, or begin a scoped implementation plan against upstream Paseo's Expo/React Native structure.
