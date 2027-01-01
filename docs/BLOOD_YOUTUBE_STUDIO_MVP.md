# BLOOD YouTube Studio MVP

## Implementation approach

This repository consumes the upstream Blood language from `anomalyco/blood`; it does not fork or modify that upstream project. The first implementation slice is an isolated Blood package under `blood-studio/`.

Upstream source reviewed: `anomalyco/blood`, branch `dev`. Its README identifies Blood as an early pre-alpha general-purpose language that compiles to native code and WebAssembly. The package pins compiler toolchain `0.0.29` to match the upstream coding-agent skill snapshot used for this implementation. Windows support is experimental; CI uses Linux x86-64.

## Current MVP scope

- Blood workflow lifecycle model.
- Explicit script-approval gate before production.
- QA gate before final review.
- Separate final-video approval and publish approval.
- Terminal state is `ReadyForManualUpload`; this MVP does not perform YouTube uploads.
- Tests cover approval and quality-gate bypass attempts.

## Approval and side-effect policy

- No YouTube OAuth credentials are stored.
- No network upload or public publishing operation is implemented.
- No merge or deployment is performed.
- No external repository is modified.
- The existing GitHub Pages workflow remains unchanged.
- Future upload integration must default to private/unlisted and require a distinct human publish approval.

## One-day MVP boundary

This is the first executable control-plane slice, not a complete autonomous video factory. Research-provider integrations, LLM script generation, TTS, image/video generation, FFmpeg rendering, asset-rights verification, channel OAuth, upload, scheduling, and analytics remain follow-on work packages. The 15 niche profiles are an architecture target and are not yet implemented as production pipelines.

## Validation

Run from the repository root after installing the pinned Blood compiler:

```sh
blood check blood-studio/
blood test blood-studio/
blood lint blood-studio/
blood run blood-studio/
```

The GitHub Actions workflow installs the pinned compiler and runs check, test, and lint. A green CI result is required before this slice is treated as validated.
