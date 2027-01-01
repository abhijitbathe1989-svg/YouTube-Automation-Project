# Build status

The Blood setup action is pinned explicitly to compiler version 0.0.29 because the package manifest is nested under `blood-studio/` rather than at the repository root.

The first CI attempt exposed this setup-path issue before compiler checks ran. The workflow has been corrected; the next push-triggered run is the validation gate.
