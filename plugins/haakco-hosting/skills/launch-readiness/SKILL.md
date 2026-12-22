---
name: launch-readiness
description: Check whether a HaakCo Hosting application is ready to go live and produce a short shareable handoff. Use when the user asks if their site is ready, wants a launch checklist, or needs a status summary for someone else.
---

# Check launch readiness

This workflow is read-only.

1. List the environments and applications to find the right one. Read the application, its
   deployment status and the environment's services.
2. Read the addresses attached to the environment: which hostnames there are, whether their DNS
   points at Hosting and whether HTTPS certificates are ready. Use `docs` with `add a domain` for
   what each state means. Read the backup status too.
3. Write a short handoff with three lists:
   - **Verified**: what the tools observed, such as the serving release and issued certificates.
   - **Problems**: failed or missing items, each with its next action.
   - **Unknown**: anything the tools could not check.

Only call a release serving when the deployment status reports it serving. Queued, building and
built are not live.
