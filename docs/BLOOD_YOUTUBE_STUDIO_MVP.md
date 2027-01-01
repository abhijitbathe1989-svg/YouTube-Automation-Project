# BLOOD YouTube Studio

## BLOOD-first implementation

The application consumes the upstream Blood language from `anomalyco/blood`; it does not fork or modify that repository. The application control plane and autopilot policy are implemented in BLOOD. External capabilities such as model inference, speech synthesis, image/video generation, rendering, storage, and YouTube API access will be integrated through explicit adapters where BLOOD's current runtime or ecosystem does not provide those capabilities.

## Autopilot modes

| Mode | Behaviour | Approval boundary |
|---|---|---|
| Manual | Human drives every action | Every action |
| Assisted | AI prepares suggestions and drafts | Human executes actions |
| Supervised | Automates safe research and production tasks | Publishing and sensitive actions |
| Autonomous | Runs the approved production pipeline | Publishing, over-budget spend, deletion, credentials, channel settings |
| Continuous | Runs recurring monitoring and improvement loops | Same critical gates as Autonomous |

The typed `autopilot_decision` function returns a policy decision only. It does not execute actions, grant credentials, schedule jobs, or publish videos.

## Non-negotiable safety invariants

- Publishing requires a distinct human approval in every mode.
- Spending beyond configured limits requires approval.
- Deleting content requires approval.
- Credential and channel-setting changes require approval.
- Script approval and final QA remain independent workflow gates.
- Continuous mode cannot relax any of these restrictions.
- All future external actions must be auditable and idempotent where applicable.

## Current implementation boundary

Implemented:
- BLOOD workflow lifecycle and approval gates.
- Five typed autopilot modes.
- Typed action classification and deterministic policy decisions.
- Tests for safe automation and sensitive-action boundaries.

Not yet implemented:
- Agent execution runtime and task queue.
- Scheduler and continuous triggers.
- AI provider, TTS, image/video, and FFmpeg adapters.
- Persistent budgets, per-channel permissions, audit database, dashboard controls.
- YouTube OAuth, upload, and analytics integrations.

## Validation

Run from `blood-studio/` with the pinned Blood compiler:

```sh
blood check
blood test
blood lint
blood run
```
