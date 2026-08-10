# Paseo Distribution for general users

> **Upstream open-source project:** [getpaseo/paseo](https://github.com/getpaseo/paseo)
>
> 본 프로젝트는 Paseo 오픈소스를 업스트림으로 삼아, 일반 사용자에게 더 편리한 기능과 경험을 제공하는 방향으로 후속 연구·개선을 이어가는 비공식 커뮤니티 프로젝트입니다.

An exploratory mobile UX/UI reskin of [Paseo](https://github.com/getpaseo/paseo), focused on making its coding-agent workflow feel more approachable to general users without changing its core capabilities.

> [!IMPORTANT]
> This is an independent design concept, not an official Paseo distribution. The repository currently contains a visual preview and implementation brief, not a runnable application.

## 지금 여기

이 저장소는 아직 실행 가능한 앱 배포본이 아니라, 일반 사용자가 Paseo의 코딩 에이전트 흐름을 더 쉽게 이해하고 사용할 수 있도록 설계 방향을 정리하는 초기 콘셉트 공간입니다.

지금 확인할 수 있는 핵심 자료는 다음 세 가지입니다.

- [`assets/paseo-calm-focus-reskin.png`](assets/paseo-calm-focus-reskin.png): 워크스페이스, Codex 세션, 변경 검토 화면의 모바일 리스킨 미리보기
- [`docs/design-brief.md`](docs/design-brief.md): 색상, 상태 표현, 터치 영역, 화면별 구현 경계
- [`docs/PROJECT_VISION.ko.md`](docs/PROJECT_VISION.ko.md): 프로젝트가 지향하는 사용자 경험과 협업 원칙

현재 단계에서 가장 좋은 기여는 큰 기능 추가보다 "처음 보는 사람이 바로 이해할 수 있는가"를 검증하는 일입니다. 화면 흐름, 문구, 접근성, 모바일 사용성, upstream Paseo와의 구현 연결 지점을 작게 제안해 주세요.

## 작업 기록

Paseo 워크스페이스에서 이어온 작업은 [작업 기록](docs/WORK_HISTORY.ko.md)에서 목적별로 확인할 수 있습니다. GitHub의 커밋 이력이 원본이며, 문서는 빠른 재개를 위한 분류 인덱스입니다.

## 프로젝트 소개

**Paseo Distribution for general users**는 Paseo 오픈소스의 강력한 기능을 일반 사용자도 더 쉽고 편리하게 활용할 수 있도록 제품 경험을 재해석하고, 그 대중화 가능성을 함께 만들어 가는 커뮤니티 프로젝트입니다.

이 프로젝트는 특정 개인의 완성품을 지향하지 않습니다. 다양한 배경의 기여자들이 디자인, 사용성, 접근성, 문서, 기능 아이디어와 구현을 자유롭게 제안하고 서로 수정·보완하면서 더 나은 배포판으로 발전시키는 열린 협업 공간을 지향합니다.

- 개발 경험이 적은 사용자도 이해할 수 있는 명확한 인터페이스
- 복잡한 코딩 에이전트 작업을 쉽게 파악할 수 있는 정보 구조
- 모바일 환경에 적합한 접근성과 사용성
- 기여자 간의 투명한 논의, 검토, 반복 개선
- Paseo 생태계와 원본 오픈소스 라이선스에 대한 존중

프로젝트의 배경과 기여 방향은 [한국어 프로젝트 비전](docs/PROJECT_VISION.ko.md)에서 자세히 확인할 수 있습니다.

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

Original content authored in this repository is available under the [MIT License](LICENSE).

The concept was created with the public Paseo interface and repository as a structural reference. Paseo itself is distributed under the [GNU AGPL-3.0-or-later](https://github.com/getpaseo/paseo/blob/main/LICENSE). The MIT license in this repository does not relicense Paseo code or other third-party material. Any future integration of upstream Paseo source code must preserve its applicable AGPL obligations and notices.

Paseo and its logo belong to their respective owner. This repository does not claim official affiliation or endorsement.
