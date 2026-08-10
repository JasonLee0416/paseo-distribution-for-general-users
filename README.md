# Paseo Distribution for general users

An exploratory mobile UX/UI reskin of [Paseo](https://github.com/getpaseo/paseo), focused on making its coding-agent workflow feel more approachable to general users without changing its core capabilities.

> [!IMPORTANT]
> This is an independent design concept, not an official Paseo distribution. The repository currently contains a visual preview and implementation brief, not a runnable application.

## Calm Focus reskin

![Paseo Calm Focus mobile reskin](assets/paseo-calm-focus-reskin.png)

The concept preserves Paseo's existing product structure while introducing:

- A warm, light productivity-oriented visual system
- Indigo primary actions and mint status feedback
- Card-based workspace and agent status presentation
- Compact, readable Codex tool activity rows
- A mobile-first changes and code-diff review experience
- Larger touch targets and clearer visual hierarchy

## Screens represented

1. **Workspaces** — projects, active Codex agents, and change counts
2. **Codex session** — conversation, tool activity, model selection, and composer
3. **Changes** — changed files, additions/deletions, and focused diff review

## Implementation direction

The reskin is intended to fit Paseo's current Expo and React Native architecture. It can be implemented primarily through:

- `packages/app/src/styles/theme.ts`
- `packages/app/src/styles/unistyles.ts`
- `packages/app/src/components/ui/`
- `packages/app/src/screens/workspace/`
- `packages/app/src/composer/`
- Existing Expo Router routes and shared UI primitives

See [the design brief](docs/design-brief.md) for tokens, interaction principles, and implementation boundaries.

## Attribution and licensing

The concept was created with the public Paseo interface and repository as a structural reference. Paseo is distributed under the [GNU AGPL-3.0-or-later](https://github.com/getpaseo/paseo/blob/main/LICENSE). Any future integration of Paseo source code should preserve its license obligations and upstream notices.

Paseo and its logo belong to their respective owner. This repository does not claim official affiliation or endorsement.
