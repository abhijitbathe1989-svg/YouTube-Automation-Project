# BLOOD Agent Production Pipeline

Status: design contract for implementation. This document does not claim that all agents or media adapters are implemented.

## Objective

Turn an approved content brief and script into a reviewed, playable 16:9 MP4 using BLOOD as the orchestration and policy language. Use GitHub Actions as the cloud execution host so routine operation is possible from GitHub mobile/web. Prefer local/open-source tools and free, rights-cleared assets. No paid generation credits are required or permitted by the default policy.

## Agent roles

| Agent | Responsibility | Required output |
|---|---|---|
| 1. Intake Agent | Validate topic, language, format, target duration and source brief | Normalized content request |
| 2. Research Agent | Gather primary/credible sources and publication dates | Source ledger with URLs, dates and claims |
| 3. Fact-check Agent | Verify every numeric, forecast and named-organization claim; label forecasts as forecasts | Claim matrix: supported / uncertain / rejected |
| 4. Script Agent | Draft or adapt Marathi narration with English technical terms; retain source markers | Versioned script sections |
| 5. Editorial Agent | Check clarity, pacing, factual balance and 8–10 minute target | Editorial report and script approval request |
| 6. Scene Agent | Convert approved sections into timed scenes, visual briefs and subtitle text | Scene manifest |
| 7. Rights & Visual Agent | Find relevant public-domain, CC0 or otherwise explicitly reusable assets; record creator, source, license and attribution | Asset manifest; block unlicensed or uncertain assets |
| 8. Voice Agent | Produce Marathi narration using a free, permitted TTS engine; verify pronunciation and duration | Narration audio and voice metadata |
| 9. Subtitle Agent | Produce synchronized Marathi subtitles and validate encoding/timing | SRT/VTT subtitle file |
| 10. Render Agent | Build a safe FFmpeg concat/timeline input and render H.264/AAC MP4 | MP4 plus render log |
| 11. QA Agent | Check file readability, duration, 1920x1080, 16:9, 30 FPS target, audio presence, subtitle timing, scene coverage and black/silent gaps | QA report; pass/fail |
| 12. Thumbnail & Metadata Agent | Create thumbnail brief, title, description, chapters, tags and source/attribution notes | YouTube metadata package |
| 13. Release Gate Agent | Present the final MP4 and metadata for human review | Explicit approval record; never self-publish |

## Dependency graph

`Intake -> Research -> Fact-check -> Script -> Editorial approval -> Scene planning`

After scene planning, rights-cleared visuals, narration and subtitles can be prepared in parallel. Rendering starts only when all required assets and approvals are present:

`Scene manifest + approved asset manifest + narration + subtitles -> Render -> QA -> Human final review`

Metadata and thumbnail preparation may run alongside rendering, but publication remains separately gated.

## BLOOD control-plane requirements

- Keep workflow state, agent contracts, validation and approval policy in BLOOD modules.
- Agents return typed, structured results; do not let free-form model text directly trigger shell commands, file writes, credentials or publication.
- Every stage must be idempotent: same input revision and tool versions should not duplicate or corrupt outputs.
- Store provenance for every factual claim and every media asset.
- Record model/provider, tool version, source URLs, license evidence, timestamps and output hashes.
- Retry transient failures with bounded attempts; route persistent failures to a human-readable blocked report.
- Never silently replace a failed source, voice or visual asset with an unverified alternative.
- Use argv-based process execution only; never interpolate user or agent text into a shell command.
- Keep large media out of Git history. Use short-lived workflow artifacts or an explicitly configured storage target.
- Pin tool versions and cache dependencies where permitted.

## Free-first policy

1. No paid APIs, paid TTS, paid stock media, paid video generation or credit-consuming services by default.
2. Prefer free/open-source software available on GitHub-hosted runners.
3. Use only assets with verified public-domain, CC0 or compatible reuse terms. Keep attribution where required.
4. If free Marathi TTS is unavailable or quality is insufficient, mark the voice stage blocked and request a human-provided recording; do not silently switch to a paid provider.
5. If a suitable rights-cleared visual cannot be found, use an approved original graphic generated from code or hold the scene. Never publish a story/video with an unverified image.

## Approval and security boundaries

- Script approval is required before final scene production.
- Asset rights must be approved before rendering.
- Final MP4 and metadata require human review.
- YouTube upload/publish requires a separate explicit user approval. No agent may publish automatically.
- GitHub PR merges and deployments require separate explicit approval.
- OAuth tokens and secrets must be stored only in GitHub Actions Secrets or an approved secret manager; never in source files, issues, logs or chat.
- Workflow permissions must be least-privilege. Do not grant repository write or publishing scopes to research, script, visual or QA agents.

## First-video acceptance criteria

For the video “2027 मधील जग बदलणारे 10 नवीन AI Trends | भविष्यातील Technology कुठे जात आहे?”:

- 8–10 minute target, landscape 16:9, 1920x1080, H.264 video and AAC audio.
- Marathi narration with English technical terms.
- All ten trends covered; every time-sensitive claim fact-checked against dated sources.
- Forecasts clearly identified as forecasts, not facts.
- Every scene has a relevant visual with documented source and reuse rights.
- Marathi subtitles included and checked.
- QA report passes; output MP4 is playable.
- No upload or publication until explicit approval.

## Implementation status and known gaps

The existing BLOOD foundation includes script, scene, timeline, render-plan and render-worker contracts. The current render worker consumes a prepared concat manifest; it does not yet create narration, fetch/approve visuals, generate subtitles or orchestrate the agents. The FFmpeg process API and complete end-to-end render must be validated in CI before claiming a working MP4 pipeline.

This specification is the acceptance contract for the next implementation increments, not evidence that the pipeline is already complete.
