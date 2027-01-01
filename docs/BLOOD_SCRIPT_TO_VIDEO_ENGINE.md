# BLOOD Script-to-Long-Form Video Engine

## Implemented in BLOOD

- `studio.script`: structured script package, source-count and fact-check validation, editorial approval gate.
- `studio.script_prompt`: validated, provider-neutral long-form script prompt builder with explicit factuality and citation constraints.
- `studio.scene_planner`: scene contract linking script sections to narration, visual briefs, subtitles, duration and source references.
- `studio.timeline`: 16:9 render profile, timeline validation and render-readiness gate.
- BLOOD entry point calls module probes so the compiler and linter see the modules as reachable.
- Tests cover missing script evidence, missing editorial approval, incomplete scenes, invalid output profiles and render approval gates.

## Target pipeline

Topic brief → research evidence → approved script → scene plan → narration assets → verified visuals → edit timeline → FFmpeg render worker → video QA → final MP4.

## Current boundary

This increment implements BLOOD-native data contracts and deterministic policy logic. It does **not** yet call an LLM, synthesize narration, generate or download visual assets, invoke FFmpeg, create an MP4, or upload to YouTube. Those capabilities require provider adapters and a render worker. The BLOOD application remains the owner of orchestration and approval policy; external tools are replaceable execution adapters.

## Initial profile

- First channel workflow: AI News Marathi.
- Long-form landscape output: 16:9, default target 1920×1080 at 30 fps.
- Duration is configurable in the timeline plan.
- News visuals require source/provenance and rights review; missing suitable imagery blocks readiness.
- Human approval remains mandatory before production and separate before YouTube upload/publication.

## Validation

CI runs the pinned upstream Blood toolchain with `blood check`, `blood test`, `blood lint` and `blood run` from `blood-studio/`.


## Cloud render worker boundary

The BLOOD render worker now invokes `ffmpeg` through `std.sys.Process.run_status`. It expects a prepared concat manifest and approved media assets in a writable workspace. The worker does not yet create those assets, generate narration, build the concat manifest, upload output to object storage, or deploy a cloud service. Those are separate production increments. CI installs FFmpeg to verify the runtime dependency is present; a real end-to-end MP4 test still requires a fixture manifest and media assets.
