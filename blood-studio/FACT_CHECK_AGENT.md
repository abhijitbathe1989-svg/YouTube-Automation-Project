# Fact-check Agent — Agent 2

## Purpose

Review each claim emitted by the Research Agent and create a traceable decision ledger. The three outcomes are:

- **Supported** — the reviewer records a second retrieved source, a specific evidence excerpt and its location.
- **Uncertain** — available evidence is insufficient, ambiguous, stale or conflicting; an uncertainty note is mandatory.
- **Rejected** — the claim is contradicted, materially misstated or not supported by the available evidence; a rationale is mandatory.

Forecasts must remain explicitly labelled as forecasts. A forecast is not verified as a future outcome; the review can only assess whether the source accurately reports the forecast and whether uncertainty is communicated. Opinions must not be rewritten as facts.

## Current implementation increment

The BLOOD module defines typed decision/report contracts and deterministic validation:

- Every decision must refer to an existing Research Agent claim.
- Every research claim must have exactly one decision.
- A Supported decision requires a second retrieved source ID, evidence excerpt and evidence location.
- An Uncertain decision requires an uncertainty note.
- Every decision requires a rationale, review method and timestamp.
- Duplicate, missing and orphaned decisions block readiness.
- A report must reference the exact research report and that research report must satisfy Agent 1's current readiness validator.

The validator checks structural traceability only. It does not read pages, independently determine truth, verify publisher independence, detect copied/syndicated reporting, call an LLM, or prove that a reviewer actually performed the stated method. A different source ID is not proof of editorial independence.

## Security and approval boundaries

- No network retrieval, shell execution, repository write, credentials or YouTube publishing capability.
- Research source URL safety and actual content-hash verification remain Agent 1 retrieval responsibilities.
- Fact-check outputs are advisory until reviewed by a human editor.
- Rejected and uncertain claims must not be silently converted to supported claims.
- No automatic script approval or publication.

## Required next increments

1. Add a provider-neutral fact-check evidence adapter that consumes verified retrieval artifacts from Agent 1.
2. Implement semantic comparison for claim/evidence entailment, contradiction and numeric/date/entity consistency.
3. Detect source duplication, syndication and publisher ownership relationships before treating sources as independent.
4. Add date-sensitive and forecast-specific policies, including explicit as-of timestamps.
5. Add structured logs, bounded retries, audit persistence and replayable evaluation fixtures.
6. Add adversarial tests for misleading excerpts, context truncation, contradictory sources, numeric drift and prompt injection in source text.
7. Add human review UI and approval records before scriptwriting can consume a ready report.

## Acceptance criteria

- Every Research Agent claim has exactly one supported/uncertain/rejected decision.
- Every supported decision is backed by a distinct retrieved source record and pinpoint evidence.
- Uncertain decisions carry explicit uncertainty notes.
- Rejected decisions carry a concrete rationale.
- No source text can directly invoke tools, execute commands, modify repositories or publish.
- Fact-check report cannot be marked ready if Agent 1 report is blocked or structurally incomplete.
- Automated tests and CI pass; semantic verification is separately evaluated before production claims are made.
