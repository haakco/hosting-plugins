---
name: email-setup
description: Set up email for a domain on HaakCo Hosting, including mailboxes and mail-client settings. Use when the user wants email on their domain, a new mailbox, mail app settings, or asks why mail is not arriving.
---

# Set up email

1. Call `docs` with `set up email`, then with `email`, and read the full sections.
2. Read the company's email service: its mail domains, the DNS records each needs and the result of
   the last check of each record. List a mail domain's mailboxes when the request is about one.
3. Work through the remaining steps in the guide's order: domain ownership, email enrolment,
   attaching the domain, creating mailboxes and configuring a mail client. Where a tool can make the
   change, preview it and get the user's agreement first. Where none can, give the panel or
   `hostingctl` step from the guide.
4. Show the DNS records email needs as the tools report them. If DNS is elsewhere, give copyable
   records.
5. Keep mailboxes separate from an application sending mail. Ask which one the user means when it
   is unclear.
6. Never ask for or show a mailbox password. Send the user to Hosting to set it.
7. If the domain already receives mail somewhere else, keep the existing MX records until the user
   approves the cutover.

Finish by stating what still has to happen before mail flows, and which checks passed.
