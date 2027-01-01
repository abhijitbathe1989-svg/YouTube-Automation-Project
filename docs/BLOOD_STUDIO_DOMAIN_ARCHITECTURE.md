# BLOOD YouTube Studio — Domain Architecture

## Goal

Build a universal, approval-controlled YouTube production studio with BLOOD as the primary application and orchestration language.

## Domain model currently implemented

- **Niches:** AI/technology, news, education, science/research, business/finance, history/documentary, entertainment, gaming, sports, travel/geography, health education, nature/environment, motivation/lifestyle, food/cooking and kids/family.
- **Formats:** vertical short, long-form, podcast, documentary, explainer and animation.
- **Departments:** research, fact-checking, scriptwriting, voice, visuals, editing, thumbnail, search optimization, quality assurance, publishing and analytics.
- **Request validation:** rejects a zero-duration content request.
- **Rendering gate:** requires both script approval and asset approval.
- **Workflow:** intake → research → script draft → script approval → production → rendered → QA passed → final approval → ready for manual upload.

## Target system boundaries

BLOOD owns domain rules, orchestration, lifecycle transitions, typed contracts, policy checks and application services.

Replaceable adapters may provide external capabilities:
- LLM and research providers
- Search and source retrieval
- Text-to-speech and audio processing
- Image and video generation
- FFmpeg-based rendering
- Thumbnail and metadata generation
- YouTube Data API and OAuth
- Analytics ingestion

An adapter is not considered implemented until its interface, failure handling, tests and operational requirements are documented. The first-party Blood language repository remains an upstream dependency and is not modified by this project.

## Approval and safety policy

- Script approval is required before production.
- Both script and assets must be approved before rendering can be initiated.
- QA failure blocks progression.
- Final video approval and YouTube publishing approval are separate decisions.
- Publishing remains disabled until a later, explicitly approved integration.
- No secrets or OAuth tokens belong in source code or Git history.
- No automatic merge, deployment or upload.

## Development sequence

1. Domain model and workflow invariants — current increment.
2. Channel, content brief and reusable production configuration.
3. Research evidence and fact-checking contracts.
4. Script versions, review comments and approval records.
5. Media asset registry and provider-neutral voice/visual interfaces.
6. Edit timeline, subtitle and render-job contracts.
7. Thumbnail, title, description and metadata quality checks.
8. End-to-end orchestration and retry/idempotency policy.
9. Secure YouTube OAuth and upload integration, behind explicit human approval.
10. Analytics and feedback loops.

## Current limitations

This is a domain foundation, not a complete video factory. It does not yet research topics, call AI providers, synthesize voice, generate media, render videos, create thumbnails, authenticate with YouTube, upload videos or collect analytics. Blood is early pre-alpha and its syntax and APIs may change; all additions must be validated with the pinned compiler in CI.
