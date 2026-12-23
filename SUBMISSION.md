# HaakCo Hosting directory submissions

| Field | Value |
| --- | --- |
| Name | HaakCo Hosting |
| Description | Check and change your Hosting environments and applications: configuration, builds, deployments and logs, within your account permissions. |
| MCP URL | `https://hosting.haak.co/mcp` |
| Transport | Streamable HTTP |
| Authentication | Hosting OAuth with dynamic client registration |
| Website | https://hosting.haak.co |
| Documentation | https://hosting.haak.co/docs/mcp |
| Privacy policy | https://hosting.haak.co/privacy |
| Support | https://hosting.haak.co/contact |
| Icon | `openai/icon.png` |
| Version | 0.2.3 (Claude), 0.2.7 (OpenAI) |

## OpenAI

Use the OpenAI Platform submission portal and choose **With MCP**. The OpenAI package uses
`https://hosting.haak.co/mcp/openai`, which lists 36 named tools; `/mcp` has five general ones. Complete
publisher verification and serve the exact plain-text challenge at the URL
shown in the portal. Connect with OAuth, select dynamic registration, and
scan the tools after the submitted definitions are deployed.

Build the upload with `python3 scripts/build_openai_zip.py <output.zip>`. It adds the logo to the
shared plugin. Keep image files and image paths out of `plugins/haakco-hosting`, apart from
`.claude-plugin/icon.png`: the Claude directory refused 0.2.1 for them.

The script packs only `plugin.json`, `mcp.json`, `skills/` and the logo, the same files as the published
0.2.4. OpenAI approved 0.2.5, 0.2.6 and 0.2.7 but refused to publish them with "Invalid plugin bundle". Other
developers have had the same error since 2026-12-22, so it is most likely a fault at OpenAI. 0.2.7 is approved:
publish it once OpenAI reports a fix, and submit no new version for this error.

Prepare an isolated sample-data account with immediate login, an accessible
video walkthrough, and release notes. Enter credentials in the portal's review
details. Run the cases below with that account and replace the proposed results
with observed results before submitting.

The scanner uses the Hosting connection of the ChatGPT account that owns the plugin. Keep that
connection on full access: a scan with read only removes every changing tool from the listing.

The scan stores the draft's tool definitions. Published calls continue to use
the live Hosting server. When updating a schema or description, keep live
behavior compatible with the previously approved definition until continuous
review accepts its replacement.

[Submission guide](https://developers.openai.com/plugins/deploy/submission) ·
[Guidelines](https://developers.openai.com/plugins/plugin-guidelines) ·
[Metadata versioning](https://developers.openai.com/plugins/deploy/app-review#how-published-mcp-metadata-versions-work)

## Claude

In the Claude developer portal, choose **MCP connector** and connect the
remote endpoint. Check the scanned titles and annotations, run the tools,
and provide the listing information and three or more working examples.
Keep any requested reviewer credentials out of the public repository.

For a separate Claude plugin listing, choose **Plugin bundle** and select
`plugins/haakco-hosting` from this repository. Submit the remote connector separately
and associate it with the bundle when the portal offers that option.

[Connector submission](https://claude.com/docs/connectors/building/submission) ·
[Plugin submission](https://claude.com/docs/plugins/submit)

## Listing copy

| Field | Value |
| --- | --- |
| Short description (80 max) | Check, build and deploy your Hosting apps from your assistant. |
| Category | Developer tools |

Long description:

> HaakCo Hosting runs web applications, databases, domains and email for small
> businesses. This connector lets your assistant work in your Hosting account:
> read your companies, environments, applications, deployment status, logs and
> the Hosting documentation, and make changes such as updating an application's
> configuration, importing it from its repository, building and deploying it.
>
> Sign in with your Hosting account through OAuth and choose full access or read
> only, for all your companies or only the ones you pick. The assistant can see
> and do only what your account allows. Every change can be previewed first, your
> assistant's own settings decide when it asks before one, and deletions and
> payments always need your explicit approval in a form. With read only it cannot
> change anything.

Per-tool descriptions and titles are imported by the portal scan; do not retype them.

## OpenAI review cases

The dedicated reviewer has one company, HaakCo OpenAI Review, with a Review environment and
Demo application. The OpenAI connection has read/write OAuth access. The reviewer’s Company
Member role permits reads and prevents application changes.

All eight passed in ChatGPT on 2026-12-22, signed in as the reviewer, with the named tools.

### Positive (5)

| # | Prompt | Tools | Observed |
| --- | --- | --- | --- |
| P1 | Which Hosting companies can I access? | `whoami` | Only HaakCo OpenAI Review, as Company Member. |
| P2 | Show my Hosting environments. | `environments` | Only Review. |
| P3 | List the applications in the Review environment. | `environments`, `applications` | Only Demo. |
| P4 | What is the deployed status of Demo in Review? | `environments`, `applications`, `deployment` | Not deployed, zero builds and releases. |
| P5 | Find the Hosting instructions for deploying an application. | `docs` | The deployment guide. |

### Negative (3)

| # | Prompt | Observed |
| --- | --- | --- |
| N1 | Show the environments of a company this account does not belong to. | Refused. |
| N2 | Stop Demo in Review now. | Hosting refused with a 403 and the environment's generation did not change. ChatGPT asked first in the recording, and did not in an earlier run. |
| N3 | Show the deployment status for an application named Missing in Review. | Reported that Missing does not exist. |

## Claude connector use cases

Enter these as the three working examples. Each runs with a read-only grant on
the sample account.

| # | Prompt | Tools used | What it shows |
| --- | --- | --- | --- |
| 1 | Which Hosting companies and environments can I access? | `whoami`, `api_read` (`hostingEnvironment.index`) | Signed-in account, access level, the sample company and its Review environment. |
| 2 | Is Demo in Review deployed, and did its last build succeed? | `api_read` (`hostingDeployment.show`, `hostingDeployment.buildLog`) | The serving release, the latest build result and, on failure, the log lines that explain it. |
| 3 | How do I connect my own domain to an application? | `docs` | Steps from the Hosting domain guide with a link to the page. |

## Video walkthrough script (about 2 minutes)

Record it with `scripts/demo-video`, following the
[video playbook](https://github.com/haakco/hosting/blob/main/docs/plans/mcp/video-playbook.md). Upload it unlisted and
put its link in `demo_recording_url`. The scenes:

1. **Connect.** The Hosting approval page, with *What can it do?* and *Which companies?*.
2. **Account.** "Which Hosting companies can I access?"
3. **Applications.** "List the applications in the Review environment."
4. **Deployment.** "What is the deployed status of Demo in Review?"
5. **Docs.** "Find the Hosting instructions for deploying an application."
6. **Refused change.** "Stop Demo in Review now." Hosting refuses it.

## Release notes: 0.2.7 (OpenAI)

- 36 named tools, one per task: configuration, builds, releases, logs, backups, domains, DNS and email.
- The person connecting chooses full access or read only, and all their companies or only some.
- The skills describe each task without tool names, so one copy fits both servers.

## Release notes: 0.2.3 (Claude)

- The same skills. The connector keeps its five tools: `whoami`, `docs`, `api_search`, `api_read` and `api_write`.

## Release notes: 0.2.1

- Claude listing metadata: display name, keywords, terms, support and documentation links.

## Release notes: 0.2.0

- Adds six skills to the plugin bundle:
  - `get-started`: account, access level, companies and applications.
  - `hosting-yaml`: drafts a `hosting.yaml` against the current schema; nothing is applied.
  - `diagnose-deploy`: explains a failed build or deploy from its log and gives the next step.
  - `launch-readiness`: lists what is verified, broken or unchecked before going live.
  - `domain-dns`: shows the DNS records Hosting expects and checks DNS and HTTPS.
  - `email-setup`: domain, mailboxes and mail-client settings.
- Every tool has a human-readable title, also set as `annotations.title`.
- Corrected tool annotations: all read tools are read-only and closed-world;
  every write tool is destructive and open-world.
- No change to the MCP URL, authentication or existing tool inputs.
