# Research Agent — Agent 1

## Scope

This increment defines the BLOOD-native Research Agent contracts and deterministic readiness rules. It does not yet perform live web searches, fetch pages, call an LLM, or persist research artifacts.

## Contracts

- `ResearchRequest`: normalized topic, language, audience, bounded collection targets and stable idempotency key.
- `ResearchQuestion`: focused question and scope.
- `ResearchSource`: URL, publisher, title, publication/retrieval timestamps, SHA-256 content-hash field, source kind and retrieval state.
- `ResearchEvidence`: excerpt and location linked to a source ID.
- `ResearchClaim`: classified statement with explicit source IDs, evidence excerpts and forecast uncertainty note.
- `ResearchReport`: actual source, claim and unresolved-gap collections. Readiness is derived from these records; caller-supplied aggregate booleans are not trusted.

## Safety and quality rules

- Only retrieved HTTPS sources with complete provenance and a correctly sized SHA-256 field are eligible.
- Candidate and rejected sources cannot support claims.
- Every claim source reference must resolve to a retrieved source in the report.
- Every evidence excerpt must link to a source explicitly referenced by its claim.
- Forecasts require an explicit uncertainty note.
- A report cannot advance with missing provenance, missing claim evidence or unresolved research gaps.
- Search results are not automatically verified facts.
- URL parsing, redirect validation, DNS/IP checks, SSRF prevention, response-size limits and content-type checks must be enforced by the retrieval adapter before a source is marked Retrieved.
- The idempotency key is part of the request contract; durable deduplication must be enforced by the future storage layer.
- This module has no publishing, repository-write or shell-execution capability.

## Implementation boundary

The current increment improves the evidence graph and deterministic validation. It still does not implement live search-provider adapters, page retrieval, actual SHA-256 computation, durable storage, retry/backoff, rate limits, observability or end-to-end integration. Those are required before Agent 1 is considered complete and before Agent 2 begins.

## Required next increments

1. Add a provider-neutral search/retrieval adapter contract with bounded request/response types.
2. Implement safe HTTPS retrieval with redirect and private-network protections, maximum response size, content-type allowlist and bounded timeout.
3. Compute hashes from retrieved bytes; never accept a caller-supplied hash as proof of retrieval.
4. Persist request, source, claim, evidence and run-state records idempotently.
5. Add bounded retry/backoff for transient failures, explicit terminal error states, structured logs and metrics.
6. Add fake-adapter tests plus an end-to-end test from request to validated research report.

Agent 2 must not begin until all Research Agent acceptance criteria pass.
