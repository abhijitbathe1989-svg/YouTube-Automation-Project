# BLOOD Agent Factory — Quick Actions & Shortcuts

Status: implementation contract; dashboard actions are not yet live.

## Objective

Provide a mobile-first Quick Actions surface inside BLOOD YouTube Studio. The same action registry must serve the mobile dashboard, desktop dashboard and department workspaces. A shortcut is enabled only when its required capability is implemented, configured and healthy.

This document defines the first dashboard increment. It does not claim that an agent runtime, scheduler, worker service or production dashboard already exists.

## Primary shortcuts

| Shortcut | Intent | Required capability | Safe initial behavior |
|---|---|---|---|
| Create Agent | Define and register an agent from a validated template | Agent registry and schema validator | Open a validated agent-definition form; do not execute code |
| Create All Agents | Create the complete first-party department agent catalogue in one batch | Bulk agent registry validator and persistence adapter | Create all 11 department agent definitions as drafts; reject the whole batch if any ID conflicts; do not execute agents |
| Run Agent | Execute a selected registered agent | Agent runtime and execution adapter | Show unavailable until runtime health and permissions pass |
| Orchestrate | Run a multi-agent workflow | Workflow orchestrator and dependency resolver | Preview the dependency graph; execution requires a separate confirmation |
| Create Workflow | Compose a reusable workflow from registered capabilities | Workflow schema and validator | Save a draft workflow definition only |
| Test Agents | Run contract, unit and integration evaluations | Test/evaluation runner | Run deterministic local/CI-safe tests only |
| Approvals | Review pending human decisions | Approval service and immutable decision log | Display pending items; approve/reject only with authenticated authorization |
| GitHub Operations | Inspect repository, branches, PRs and CI | GitHub adapter with least-privilege scopes | Read-only by default; writes require explicit confirmation |
| Monitoring | Inspect agent health, runs, failures and resource use | Telemetry and run-history service | Show unavailable/unknown rather than fabricated health data |

## Capability registry

The dashboard must not infer readiness from a shortcut's presence. Each action must be backed by a capability record containing:

- Stable action ID and display label.
- Required permission and role.
- Capability implementation/version.
- Dependency health state.
- Input schema version.
- Whether the action is read-only or mutating.
- Whether human confirmation is required.
- Audit event name.
- Timeout and bounded retry policy, where applicable.

Supported capability states:

- `planned`: design exists, no executable implementation.
- `implemented`: code exists but has not passed required validation.
- `ready`: dependencies and health checks pass.
- `degraded`: available with a known limitation.
- `blocked`: execution is prohibited.
- `disabled`: intentionally unavailable.

The UI must show the state and reason. Never render a planned or blocked action as ready.

## Interaction and safety rules

1. Use responsive layouts and large touch targets; all core operations must be usable on Android mobile.
2. Every action must show its input summary and expected side effects before execution.
3. Mutating operations require a confirmation step with the target resource clearly identified.
4. GitHub merges, branch deletion, deployments, secret changes and YouTube upload/publishing remain separately approval-gated.
5. No agent may grant itself permissions, bypass an approval, or modify its own policy.
6. Enforce server-side authorization; hiding a button is not access control.
7. Use idempotency keys for execution requests and prevent duplicate submissions.
8. Display execution ID, current state, timestamps and a human-readable failure reason.
9. Keep an append-only audit trail for action requests, approvals, denials and results.
10. Never expose credentials, tokens or secret values in the dashboard, logs or action payloads.

## Shared action lifecycle

`Available → Input validation → Permission check → Approval (when required) → Queued → Running → Succeeded / Failed / Cancelled`

A request may instead finish as `Rejected` or `Blocked` before it is queued. Cancellation must be cooperative and must not imply that an external side effect was rolled back.

## Dashboard information architecture

- **Overview:** capability health, pending approvals, recent runs and blocked dependencies.
- **Quick Actions:** the eight shortcuts above, each with state and concise explanation.
- **Agents:** registered agents, versions, owners, permissions and lifecycle state.
- **Workflows:** drafts, validated workflows, execution history and dependency graph.
- **Approvals:** pending and historical decisions with actor, timestamp and rationale.
- **Activity:** searchable audit events and execution logs.
- **Settings:** role and capability configuration; secrets remain in the approved secret manager.

## Delivery sequence

### Increment 1 — Contracts and capability discovery
- Define action, capability, permission, approval and execution-state contracts in BLOOD.
- Add deterministic validation and tests.
- Publish this dashboard contract and dependency map.

### Increment 2 — Read-only mobile dashboard
- Render capability states, agent inventory, recent run summaries and pending approval counts.
- Connect only verified read-only adapters.
- Add responsive and accessibility tests.

### Increment 3 — Safe draft operations
- Enable Create Agent and Create Workflow as validated draft creation only.
- Add ownership, versioning, schema validation and audit records.

### Increment 4 — Execution and orchestration
- Enable Run Agent and Orchestrate only after the runtime, queue, idempotency, cancellation, bounded retries and telemetry are implemented and tested.

### Increment 5 — Approvals and GitHub operations
- Add authenticated approval decisions and least-privilege GitHub operations.
- Keep merge, deployment, credential and publishing actions behind independent explicit approval.

### Increment 6 — Monitoring and production hardening
- Add health checks, metrics, traces, failure recovery, rate limits and security tests.
- Verify mobile workflows end to end before marking the dashboard production-ready.

## Acceptance criteria

- All eight shortcuts appear in the mobile dashboard with accurate capability states.
- A planned, degraded or blocked capability cannot be executed.
- Server-side permission checks reject unauthorized calls.
- Mutating actions are confirmed and audited.
- Duplicate requests with the same idempotency key do not create duplicate work.
- Failure, timeout and cancellation states are visible and traceable.
- No action can merge a PR, deploy, change secrets or publish to YouTube without separate explicit human approval.
- CI runs contract, unit, authorization and UI tests.
- The dashboard is not described as operational until its real integrations pass end-to-end validation.

## Dependencies and current limitations

The current BLOOD work includes the domain/workflow foundation and draft Research Agent and Fact-check Agent contracts. The repository's existing production-pipeline specification also identifies outstanding retrieval, persistence, media-adapter and end-to-end validation work.

The Quick Actions dashboard depends on a verified agent registry, runtime, orchestration service, approval service, telemetry and authenticated UI/API boundary. Until those exist, corresponding shortcuts must remain visibly planned or blocked.

This contract does not authorize merging existing pull requests, deployment, credential changes or YouTube publishing.


## Parallel implementation status (2027-01-01)

Work is being developed across the following tracks in the same feature branch:

- **Agent catalogue:** 11 department templates and all-or-nothing duplicate validation.
- **Runtime contract:** queue eligibility, idempotency-key presence, lifecycle transitions and external-action approval checks.
- **Orchestration contract:** workflow readiness and separate publishing approval.
- **Mobile UI preview:** responsive quick-action cards and an in-browser draft catalogue preview.

The static web preview does not persist agent definitions. Database-backed registration, authenticated API endpoints, durable queues, worker execution, approval storage and telemetry are still required before live operations can be enabled. The BLOOD runtime and orchestration files currently define policy/state contracts and probes, not production worker services.

CI remains the acceptance gate. Do not mark these workstreams production-ready until the latest uncancelled workflow run passes blood check, blood test, blood lint and blood run.
