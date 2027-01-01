# BLOOD YouTube Studio — BLOOD-first foundation

This package is the BLOOD-native application and workflow control-plane foundation for a universal YouTube production studio.

## Implemented in BLOOD

- Domain enums for 15 content niches, six video formats and eleven production departments.
- A provider-neutral content request model and basic request validation.
- Workflow lifecycle and typed approval gates.
- Rendering gate requiring both script and asset approval.
- QA gate, final-video approval and separate publishing approval.
- Manual-upload terminal state; no external upload or publishing action is exposed.

## Planned modules

The next increments will add typed contracts and implementations for channel configuration, research evidence, script versions, media assets, edit timelines, thumbnail/metadata packages, QA reports, provider adapters and analytics. Each integration must be testable behind an interface. BLOOD remains the application and orchestration language; external media engines and APIs are adapters, not hidden dependencies.

## Validate

Run from this package directory:

```sh
blood check
blood test
blood lint
blood run
```

See [the domain architecture](../docs/BLOOD_STUDIO_DOMAIN_ARCHITECTURE.md) and [the MVP scope and limitations](../docs/BLOOD_YOUTUBE_STUDIO_MVP.md).
