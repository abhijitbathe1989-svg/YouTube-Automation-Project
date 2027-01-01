# BLOOD YouTube Studio

BLOOD-native workflow control plane and autopilot policy core.

## Autopilot modes

- **Manual:** every action requires a human decision.
- **Assisted:** AI can prepare recommendations and drafts; execution remains human-controlled.
- **Supervised:** safe research and production tasks can run automatically; sensitive actions require approval.
- **Autonomous:** the pipeline can run approved safe tasks end-to-end, but cannot publish, exceed budgets, delete content, change credentials, or change channel settings without approval.
- **Continuous:** autonomous policy plus recurring monitoring and improvement loops; it inherits every critical approval gate.

The current implementation provides a deterministic, typed policy decision function. It does not yet provide a scheduler, agent runtime, provider integrations, persistent job queue, or YouTube upload implementation.

## Safety invariants

- Publishing always requires a separate human approval.
- Spending above configured limits requires approval.
- Deletion, credential changes, and channel-setting changes require approval.
- Script approval and final-video QA gates remain independent.
- A policy decision is not proof that an external action has executed.

## Validate

Run inside `blood-studio/`:

```sh
blood check
blood test
blood lint
blood run
```
