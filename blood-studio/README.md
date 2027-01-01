# BLOOD YouTube Studio — MVP core

This package is the first Blood-native workflow control-plane slice.

## What it does

- Models the content-production lifecycle.
- Blocks production until the script is approved.
- Blocks progression when video QA fails.
- Requires final-video approval and a separate publish approval.
- Stops at `ReadyForManualUpload`; no external upload or publishing action is available.

## Validate

```sh
blood check blood-studio/
blood test blood-studio/
blood lint blood-studio/
blood run blood-studio/
```

See [the MVP architecture and limitations](../docs/BLOOD_YOUTUBE_STUDIO_MVP.md).
