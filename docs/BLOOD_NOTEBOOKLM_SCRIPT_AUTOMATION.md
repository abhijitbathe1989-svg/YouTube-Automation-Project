# BLOOD YouTube Studio — NotebookLM Script Automation

## Objective

Create a BLOOD-orchestrated workflow that prepares YouTube scripts and verified research sources, then adds the approved material to a selected NotebookLM notebook through Google's documented Notebook API when the user's account and project are eligible.

The initial active channel profile is **AI News Marathi**. The domain model remains universal across all 15 YouTube niches.

## Verified integration

Google publishes the Gemini Notebook API (formerly NotebookLM) at https://developers.google.com/notebook/docs. Its documentation describes:
- Creating notebooks through `POST /v1/notebooks`.
- Adding sources through `POST /v1/{notebook}/sources`.
- Uploading local files through `POST /upload/v1/{notebook}/sources:upload`.
- Listing and retrieving sources, including asynchronous ingestion states.
- Markdown and plain-text sources, web pages, YouTube URLs and supported uploaded file formats.

The API is documented as **Early Access Public Preview**. Current documentation says it is available for personal Google Accounts; Google Workspace accounts are not yet supported. Calls require OAuth authorization with the `https://www.googleapis.com/auth/notebook` scope and a Google Cloud quota project. See the official docs before enabling the live adapter:
- https://developers.google.com/notebook/docs
- https://developers.google.com/notebook/docs/sources

This integration must not use private endpoints, reverse-engineered browser calls, or guessed APIs.

## BLOOD-owned workflow

1. Create a content request with niche, language, format and target duration.
2. Research current information and retain source URLs, publication dates and evidence notes.
3. Fact-check the research; reject unsupported or contradictory claims.
4. Draft a script with hook, narration, scene/visual cues, transitions, closing and source notes.
5. Run editorial checks for language, originality, factual support, suitability and completeness.
6. Save a versioned Markdown source package containing the script and a separate research bibliography.
7. Require human script-transfer approval.
8. Check account eligibility, API availability, notebook target and payload size.
9. Submit the source through the official API adapter only when configured and authorized.
10. Poll source ingestion until ACTIVE or FAILED; do not mark PROCESSING as complete.
11. Record the Notebook resource name, source resource name, state and error details.
12. Keep video production and YouTube upload behind separate approval gates.

## Universal niche profiles

AI/Technology; News; Education; Science/Research; Business/Finance; History/Documentary; Entertainment; Gaming; Sports; Travel/Geography; Health Education; Nature/Environment; Motivation/Lifestyle; Food/Cooking; Kids/Family.

AI News Marathi is the first enabled profile. Each profile will later define language, editorial policy, source requirements, format templates and review rules.

## BLOOD contracts in this increment

`src/notebooklm.blood` defines typed account eligibility, API availability, source format, approval and ingestion states. Its policy functions fail closed unless:
- the account is a personal Google Account;
- the public-preview API is explicitly enabled;
- the script package has explicit human approval;
- the text payload is non-empty and no larger than 1,000,000 bytes.

Ingestion is considered ready only when Google reports `ACTIVE`.

These are policy contracts, not a live network adapter. The current increment does not make OAuth requests, call Google, create notebooks, upload scripts, or store credentials.

## One-time Google setup (user action)

1. Sign in once at https://notebook.google.com/ using the personal Google Account that will own the notebooks.
2. Select or create a Google Cloud project and enable `notebook.googleapis.com`.
3. Authorize the Notebook API scope using Google's documented OAuth flow: `https://www.googleapis.com/auth/notebook` (the quickstart also shows the Cloud Platform scope for Application Default Credentials).
4. Send the selected project ID as `x-goog-user-project` on API calls.
5. Create or select the destination notebook only after OAuth succeeds; then submit the approved Markdown source and poll until the source state is `ACTIVE` or `FAILED`.

The official quickstart requires a one-time Gemini Notebook sign-in before notebook creation. Never ask the user to paste access tokens or client secrets into chat or commit them to the repository.

## Credentials and mobile-first setup

- Never commit OAuth tokens, client secrets or project credentials.
- Use GitHub Actions secrets or a secure credential broker only after the OAuth design is reviewed.
- The user must authorize the Google account and select the destination notebook.
- The user can review the generated Markdown package from Android; heavier execution runs in GitHub Actions/cloud infrastructure.
- If the account is Workspace-only or API access is unavailable, export the Markdown file for manual addition in NotebookLM.

## Safety gates

- Research and script generation do not imply approval.
- NotebookLM transfer requires a separate explicit approval.
- A failed or pending ingestion cannot be reported as successful.
- NotebookLM source addition does not authorize NotebookLM sharing, deletion, publishing, or YouTube upload.
- No automatic merge, deployment or YouTube publishing.
- Preserve all existing repository work and keep this increment in a reviewable pull request.

## Current status

This increment adds BLOOD-native policy contracts and tests plus this integration specification. A production adapter still requires secure OAuth, project configuration, notebook selection, network capability in the pinned BLOOD runtime or a narrowly scoped transport adapter, retries, idempotency and live end-to-end tests.
