---
name: email-setup
description: Set up email for a domain on HaakCo Hosting, including mailboxes and mail-client settings. Use when the user wants email on their domain, a new mailbox, mail app settings, or asks why mail is not arriving.
---

# Set up email

1. Call `docs` with `set up email`, then with `email`, and read the full sections.
2. Work through the steps in the guide's order: domain ownership, email enrolment, attaching the
   domain, creating mailboxes and configuring a mail client. Use `api_search` with `email` for each
   operation and preview every change before approval.
3. Show the DNS records email needs as reported by the API. If DNS is elsewhere, give copyable
   records.
4. Keep mailboxes separate from an application sending mail. Ask which one the user means when it
   is unclear.
5. Never ask for or show a mailbox password. Send the user to Hosting to set it.
6. If the domain already receives mail somewhere else, keep the existing MX records until the user
   approves the cutover.

Finish by stating what still has to happen before mail flows, and which checks passed.
