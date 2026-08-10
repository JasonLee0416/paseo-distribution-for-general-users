# Calm Focus design brief

## Objective

Make Paseo easier to scan and operate for users who are comfortable directing an AI coding agent but do not want a dense IDE-style interface on mobile.

The concept changes presentation, not the underlying daemon, Codex provider, workspace, terminal, Git, or review models.

## Visual system

| Role | Proposed value |
| --- | --- |
| App background | `#F7F7FA` |
| Elevated surface | `#FFFFFF` |
| Primary text | `#171A2B` |
| Secondary text | `#6B7280` |
| Primary action | `#6C63FF` |
| Primary soft surface | `#EDEBFF` |
| Success | `#2CCB93` |
| Destructive | Restrained coral |
| Card radius | 16–20 px |
| Touch target | 44 px minimum |
| Spacing rhythm | 8 px base |

## Interaction principles

- Show current agent state before secondary metadata.
- Present tool activity as compact progress rows rather than terminal-like noise.
- Keep model and provider controls accessible without dominating the composer.
- Use color as a status signal, not decoration.
- Keep changed-file counts and diff actions reachable with one hand.
- Preserve native safe areas and Paseo's compact-versus-desktop layout behavior.

## Screen mapping

### Workspaces

- Keeps Paseo's existing project/workspace hierarchy.
- Groups path, provider state, and change count inside one tappable card.
- Uses simple `All` and `Running` filters to reduce scanning cost.

### Codex session

- Keeps the existing message timeline and composer relationship.
- Condenses tool calls into status rows with clear completion/progress states.
- Keeps the model selector inside the composer.

### Changes

- Keeps the existing Changes/Files split.
- Prioritizes file-level addition and deletion counts.
- Presents a focused mobile diff followed by one low-ambiguity completion action.

## Implementation boundaries

This concept intentionally does not introduce:

- A new backend or protocol
- New consumer-chat or social features
- Bottom-tab navigation
- Changes to Codex authentication or provider behavior
- A replacement for Paseo's daemon, terminal, Git, or review engines

## Suggested implementation order

1. Add the new semantic color tokens and light theme variant.
2. Reskin shared controls, cards, status elements, and composer primitives.
3. Update the workspace list and compact workspace header.
4. Update tool-call presentation and the mobile changes surface.
5. Validate web, iOS, and Android layouts with the existing test suites.
