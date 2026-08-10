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

- Development environment: Paseo runs independently on Windows desktop A and MacBook desktop B; daemon state is intentionally not shared between devices.
- GitHub is the cross-device source of truth. Sync by repository, branch, and commit rather than by copying Paseo daemon or workspace state.
- Start each work session with `git fetch origin` then `git pull --ff-only`. End a completed, verified change with an intentional commit and `git push`.
- Never modify the same branch concurrently on both devices. Use separate device- or task-specific branches for parallel work, then integrate deliberately.
- Windows A verified baseline: Paseo v0.3.1 daemon at `127.0.0.1:6767`, home `C:\\Users\\user\\.paseo`, `paseo.cmd` CLI, and Codex provider smoke test. MacBook B installation/workspace registration is a next-step setup task unless independently verified there.
- Recently updated: `README.md` includes a `지금 여기` section explaining the current state, key files, and best contribution path.
- Git history is summarized by work area in `docs/WORK_HISTORY.ko.md`; keep it aligned with intentional, user-facing milestones while Git remains the source of truth.
- Next useful actions: on MacBook B, clone or fast-forward this branch, register the local checkout as a Paseo workspace, then validate the local daemon and a non-destructive Codex smoke test.
