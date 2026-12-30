# YouTube Automation Studio — readiness audit

Audit date: 2026-12-30
Repository: `abhijitbathe1989-svg/YouTube-Automation-Project`
Branch reviewed: `main`

## Verified repository state

- The repository is a static HTML project portal.
- The root page links to the Beautiful Earth AI production control room.
- A GitHub Pages workflow exists at `.github/workflows/pages.yml`, triggered by pushes to `main` and manual dispatch.
- The workflow grants `contents: read`, `pages: write`, and `id-token: write`; it uploads the repository root as the Pages artifact.
- No `package.json`, application backend, test suite, n8n workflow exports, YouTube OAuth implementation, video-rendering pipeline, or YouTube publishing implementation was found in the inspected root paths.
- The README accurately states that this portal does not implement those runtime capabilities.

## Architecture correction

n8n is the intended workflow orchestration layer. The portal should link to or report on n8n-backed workflows; it should not duplicate n8n's scheduler, execution engine, retry model, or credential store.

## Proposed workflow boundaries

1. **Research intake** — scheduled/manual trigger, topic discovery, source capture, deduplication, and a persisted research record.
2. **Editorial package** — structured outline, script, title/description/tags, source citations, and versioned outputs.
3. **Review gate** — human approval before asset generation or any public action; reject/revise paths must be explicit.
4. **Asset production** — thumbnail and video render jobs, deterministic job IDs, artifact storage, and completion callbacks.
5. **YouTube publishing** — OAuth connection, private/unlisted upload first, metadata validation, then a separate human-confirmed schedule/publish step.
6. **Analytics feedback** — scheduled read-only metrics collection and experiment reporting; never auto-change published metadata without review.
7. **Operations** — centralized error workflow, bounded retries with backoff, dead-letter/manual-review state, execution correlation IDs, and alerting.

## Production blockers

- No n8n instance URL, workflow inventory/export, or execution history was available in this repository.
- YouTube OAuth credentials, channel identity, API quota configuration, and upload permissions have not been verified.
- No end-to-end tests for n8n workflow paths, retries, idempotency, approval enforcement, or YouTube upload exist in the inspected repository.
- No verified backup/restore or incident-recovery procedure for n8n workflow definitions and credential metadata was found.

## Required safety controls

- Keep n8n credentials in n8n's credential store; never export secrets into Git.
- Use least-privilege credentials and separate development/test from production workflows.
- Add idempotency keys to upload/render requests to prevent duplicate assets or videos after retries.
- Require explicit human approval for public publishing, scheduling, deletion, paid API usage, and irreversible channel changes.
- Keep upload initially private/unlisted and verify the resulting video ID and metadata before any public release.
- Log workflow ID, execution ID, content ID, and external request IDs while redacting tokens and personal data.

## Next evidence needed

A read-only n8n audit requires the n8n base URL and a restricted API key or an exported workflow JSON bundle with credential values removed. With that evidence, review active workflows, nodes, connections, error paths, retry settings, schedule triggers, and credential references. Do not share raw credential values.

## Scope

This audit is source/repository-only. It did not connect to n8n, access YouTube, deploy the site, change GitHub Pages settings, publish content, or alter external systems.
