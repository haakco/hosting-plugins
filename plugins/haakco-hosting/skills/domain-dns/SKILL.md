---
name: domain-dns
description: Connect a domain to a HaakCo Hosting application and set up its DNS records. Use when the user wants to point a domain at Hosting, add or change DNS records, move DNS to or from Hosting, or asks why a domain or HTTPS is not working.
---

# Connect a domain and set up DNS

1. Call `docs` with `add a domain`, then with `dns`, and read the full sections.
2. List the company's domains and the addresses attached to the application's environment. Check
   whether the domain's ownership is verified and whether its DNS is hosted by Hosting or by another
   provider.
3. Show the exact records Hosting expects, as the tools report them, not from memory.
   - **Hosting DNS:** read the current records, then preview the change and show what it adds or
     replaces. Apply exactly what was previewed, and only after the user agrees. Never remove
     unrelated records.
   - **External provider:** give copyable records (type, name, value, TTL) and explain where they
     go. You cannot change the other provider.
4. Check DNS and HTTPS separately afterwards. Report what is observed now and what is still
   propagating. Suggest making the domain primary only when both are ready.

If a step has no tool, give the panel or `hostingctl` step from the guide.
