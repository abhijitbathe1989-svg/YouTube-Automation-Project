# YouTube Automation Studio

A standalone public project portal for the YouTube Automation Project.

## Deployment

GitHub Actions deploys this static site to GitHub Pages on pushes to `main`.

Expected URL: https://abhijitbathe1989-svg.github.io/YouTube-Automation-Project/

If Pages has not been enabled for this repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.

## Scope

This portal links to the existing Beautiful Earth AI production control room, which currently contains the documented research and approval workflow foundation. The portal itself does not implement a separate authentication system, YouTube OAuth, worker runtime, rendering pipeline, or publishing integration. Those are separate engineering milestones and must be tested before being described as operational.

No service-role keys, OAuth secrets, or other credentials belong in this static site.
