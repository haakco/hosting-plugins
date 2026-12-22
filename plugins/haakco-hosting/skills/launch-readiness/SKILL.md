---
name: launch-readiness
description: Check whether a HaakCo Hosting application is ready to go live and produce a short shareable handoff. Use when the user asks if their site is ready, wants a launch checklist, or needs a status summary for someone else.
---

# Check launch readiness

This workflow is read-only.

1. Resolve the environment and application with `api_read` (`hostingEnvironment.index`, then
   `hostingApplication.index`). Read `hostingApplication.show`, `hostingDeployment.show` and
   `hosting.services.index`.
2. Check the domains with `api_search` (query `domains`) and `api_read`: which hostnames are
   attached, whether DNS points at Hosting and whether HTTPS certificates are issued. Use `docs`
   with `add a domain` for what each state means.
3. Write a short handoff with three lists:
   - **Verified**: what the tools observed, such as the serving release and issued certificates.
   - **Problems**: failed or missing items, each with its next action.
   - **Unknown**: anything the tools could not check.

Only call a release serving when `hostingDeployment.show` reports it serving. Queued, building and built are
not live.
