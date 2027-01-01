# BLOOD YouTube Studio — Long-Form Video Production

## Objective

Deliver a complete, reviewable, upload-ready long-form YouTube video from an approved topic brief. BLOOD is the workflow orchestrator; AI BRAIN provides model routing and agent coordination; specialist providers perform research, narration, image/video generation, and media processing.

This increment defines the production contract. It does not claim that the external providers, credentials, or live YouTube upload are already connected.

## Initial output profile

- Format: long-form landscape video.
- Aspect ratio: 16:9.
- Default render target: 1920×1080 (Full HD), with configurable output profiles.
- Duration: configurable per request; no fixed limit in the workflow contract.
- Languages: configurable per channel, beginning with Marathi for the AI News workflow; English also supported.
- Deliverables: rendered MP4, script, narration assets, subtitles, thumbnail, title, description, chapters, source list, asset manifest, and QA report.
- Frame rate, codec, bitrate, audio loudness, and provider model are selected by a render profile and validated before export.

## Production stages

1. **Brief intake** — niche, audience, language, topic, target duration, format, tone, and channel profile.
2. **Research** — gather dated primary and reputable secondary sources; preserve source URLs and retrieval timestamps.
3. **Fact-check** — attach claims to sources, flag disagreement and uncertainty, and block unsupported factual claims.
4. **Script** — create a structured long-form script with hook, introduction, sections, transitions, conclusion, and calls to action where appropriate.
5. **Editorial approval** — require human approval before media production.
6. **Storyboard** — split the script into scenes with narration text, estimated duration, visual brief, on-screen text, and source/rights metadata.
7. **Narration** — synthesize or import voice tracks; check completeness, pronunciation, clipping, silence, and timing.
8. **Visual assets** — generate or retrieve scene assets. Every asset must have provenance, usage-rights status, and a matching scene. News visuals must be authentic and relevant; do not publish a story without a suitable verified image.
9. **Assembly** — use FFmpeg or a compatible renderer to align narration, visuals, captions, transitions, music, and sound effects.
10. **Render validation** — inspect duration, resolution, aspect ratio, audio/video streams, subtitle timing, black frames, missing media, and export integrity.
11. **Packaging** — create thumbnail, title, description, chapters, tags where useful, and disclosure/attribution text.
12. **Final review** — present the video and QA report for human approval.
13. **Upload** — use the official YouTube Data API only after a separate explicit upload/publish approval. Default to private or unlisted staging where supported; never silently publish.
14. **Analytics** — ingest permitted performance metrics and generate improvement suggestions.

## Scene contract

Each scene should carry:
- stable scene ID and sequence number;
- script segment and narration asset reference;
- target duration and timing;
- visual prompt or selected asset reference;
- source URL, creator, license/permission, and attribution requirements;
- subtitle/caption segment;
- generation/render status and retry metadata.

## Quality gates

A render cannot advance unless:
- every script section is represented in the timeline;
- narration and subtitle tracks cover the intended content;
- every visual has a valid asset reference and rights/provenance record;
- audio and video streams decode successfully;
- no required scene is missing;
- source and fact-check review is complete;
- the QA report is available.

A final video cannot be marked upload-ready without human final approval. Upload and public publishing are separate authorization steps.

## Provider architecture

BLOOD owns workflow state, typed requests, policy gates, retries, and audit events. AI BRAIN routes model calls. Provider adapters are replaceable:
- LLM/research adapter;
- TTS adapter;
- image/video generation and retrieval adapters;
- FFmpeg/render worker;
- storage adapter;
- YouTube Data API adapter.

Do not hard-code a single model vendor into the domain layer. Provider availability, pricing, quotas, licensing, and regional support must be checked before enabling a provider.

## Mobile-first operation

The user should be able to create briefs, inspect scripts/storyboards, review rendered previews, approve gates, and inspect run status from Android. Heavy rendering runs on a cloud worker or a supported remote compute environment; the phone is not expected to render long videos locally.

## Security and approvals

- Store OAuth tokens and provider keys in a secret manager or protected CI environment, never in source control or chat.
- Use least-privilege scopes and short-lived credentials where supported.
- Record who approved each stage and when.
- Require explicit approval for NotebookLM transfer, final production, YouTube upload, and public publishing.
- Never bypass failed fact-check, copyright, or render QA gates.

## Current implementation status

This document is the long-form production design contract. The existing BLOOD MVP currently models domain and approval gates and NotebookLM transfer policy. It does not yet implement live research, TTS, image/video generation, FFmpeg rendering, cloud storage, OAuth, or YouTube upload. Those adapters must be implemented and tested incrementally before the end-to-end workflow can be called operational.
