# Research Agent — Agent 1

## Scope

This increment defines the BLOOD-native Research Agent contracts and deterministic readiness rules. It does not yet perform live web searches, fetch pages, call an LLM, or persist research artifacts.

## Contracts

- `ResearchRequest`: normalized topic, language, audience and bounded research targets.
- `ResearchQuestion`: focused question and scope.
- `ResearchSource`: URL, publisher, title, publication/retrieval timestamps, content hash, source kind and retrieval state.
- `ResearchClaim`: extracted statement, classification, source references, evidence excerpts and uncertainty note.
- `ResearchReport`: aggregate handoff contract for the Fact-check Agent.

## Safety and quality rules

- Only retrieved HTTPS sources with provenance and a content hash are usable.
- Candidate and rejected sources cannot support claims.
- Forecasts require an explicit uncertainty note.
- A report cannot advance with missing provenance, missing claim evidence or unresolved research gaps.
- Search results are not automatically verified facts.
- This module has no publishing, repository-write or shell-execution capability.

## Implementation boundary

Live search-provider adapters, page retrieval, content hashing, durable storage, retry/backoff, rate limits, observability and end-to-end integration are subsequent increments of Agent 1. Agent 2 must not begin until Agent 1 passes its full acceptance criteria.
