---
name: get-started
description: First steps with HaakCo Hosting. Use when the user has just connected Hosting, asks what Hosting can do, which companies or applications they can access, or what their access allows.
---

# Get started with Hosting

1. Call `whoami`. Tell the user which account is signed in, their company memberships and
   whether the grant is read-only or read-write. Explain that read-only cannot change anything.
2. Call `companies`. If there is more than one, ask which one to use unless the request names it.
3. Call `environments` for that company, then `applications` for the environment the user picks.
   Show each application's name and what `deployment` reports as serving. A queued or building
   release is not serving.
4. Offer next steps the user can ask for in plain words, for example "why did my last deploy
   fail?", "is my site ready to launch?", "connect my domain", "set up email" or "write my
   hosting.yaml".

If a tool is refused, say what access it needs and point to
https://hosting.haak.co/docs/mcp-access rather than retrying.
