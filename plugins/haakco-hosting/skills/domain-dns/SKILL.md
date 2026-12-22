---
name: domain-dns
description: Connect a domain to a HaakCo Hosting application and set up its DNS records. Use when the user wants to point a domain at Hosting, add or change DNS records, move DNS to or from Hosting, or asks why a domain or HTTPS is not working.
---

# Connect a domain and set up DNS

1. Call `docs` with `add a domain`, then with `dns`, and read the full sections.
2. Find the application with `api_read` (`hostingApplication.index`) and the domain operations with
   `api_search` (query `domains`).
   Check whether the domain's ownership is verified and whether its DNS is hosted by Hosting or
   by another provider.
3. Show the exact records Hosting expects, as reported by the API, not from memory.
   - **Hosting DNS:** preview the change, list existing records it keeps, and follow the approval
     flow in the server instructions. Never remove unrelated records.
   - **External provider:** give copyable records (type, name, value, TTL) and explain where they
     go. You cannot change the other provider.
4. Check DNS and HTTPS separately afterwards. Report what is observed now and what is still
   propagating. Suggest making the domain primary only when both are ready.
