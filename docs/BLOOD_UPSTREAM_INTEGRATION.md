# BLOOD upstream source integration

The complete official `anomalyco/blood` source is intended to live under `blood/`.
The YouTube Studio product remains under `blood-studio/`.

## Import policy

- Preserve upstream source files, directory structure, and `blood/LICENSE`.
- Pin each import to a reviewed upstream commit SHA.
- Keep the upstream compiler/runtime distinct from product-specific application code.
- Record the exact source commit in `docs/BLOOD_UPSTREAM_SNAPSHOT.md`.
- Do not push changes to the upstream repository.
- Treat upstream updates as reviewable snapshots; do not silently overwrite local product code.

The import workflow fetches a pinned commit and copies its complete working tree, excluding only upstream Git metadata. It does not copy upstream commit history. The imported source is staged on a separate branch and submitted as a review pull request.

The inspected upstream `dev` snapshot contains 9,311 tree entries and approximately 264.8 MB of file content. GitHub Actions performs the large import so routine development remains mobile-friendly.
