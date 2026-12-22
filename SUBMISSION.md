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
| Version | 0.2.2 (Claude), 0.2.5 (OpenAI) |

## OpenAI

Use the OpenAI Platform submission portal and choose **With MCP**. The OpenAI package uses
`https://hosting.haak.co/mcp/openai`, which lists the same five tools as `/mcp`. Complete
publisher verification and serve the exact plain-text challenge at the URL
shown in the portal. Connect with OAuth, select dynamic registration, and
scan the tools after the submitted definitions are deployed.

Build the upload with `python3 scripts/build_openai_zip.py <output.zip>`. It adds the logo to the
shared plugin. Keep image files and image paths out of `plugins/haakco-hosting`, apart from
`.claude-plugin/icon.png`: the Claude directory refused 0.2.1 for them.

Prepare an isolated sample-data account with immediate login, an accessible
video walkthrough, and release notes. Enter credentials in the portal's review
details. Run the cases below with that account and replace the proposed results
with observed results before submitting.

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
> Sign in with your Hosting account through OAuth and choose read-only or read
> and write access. The assistant can see and do only what your account allows.
> Every change can be previewed first, your assistant asks before it runs one,
> and deletions and payments always need your explicit approval in a form. With
> a read-only grant it cannot change anything.

Per-tool descriptions and titles are imported by the portal scan; do not retype them.

## OpenAI review cases

The dedicated reviewer has one company, HaakCo OpenAI Review, with a Review environment and
Demo application. The OpenAI connection has read/write OAuth access. The reviewer’s Company
Member role permits reads and prevents application changes.

**Run these cases again before resubmitting.** The observed results below were recorded with the
per-feature tools that Hosting v1.0.1209 replaced on 2026-12-22. The expected tool calls are for the
five-tool server and have not been observed in ChatGPT yet.

### Positive (5)

| # | Prompt | Expected tool calls | Observed in ChatGPT on 2026-12-02 |
| --- | --- | --- | --- |
| P1 | Which Hosting companies can I access? | `whoami` | Listed only HaakCo OpenAI Review and identified the Company Member role. |
| P2 | Show my Hosting environments. | `api_read` (`hostingEnvironment.index`) | Listed Review as the only accessible environment. |
| P3 | List the applications in the Review environment. | `api_read` (`hostingEnvironment.index`, then `hostingApplication.index`) | Listed Demo as the only application and showed its configured runtime. |
| P4 | What is the deployed status of Demo in Review? | `api_read` (`hostingApplication.index` if needed, then `hostingDeployment.show`) | Reported Demo as not deployed, with zero builds and releases and no serving release. |
| P5 | Find the Hosting instructions for deploying an application. | `docs` | Returned the official deployment guides and explained how to verify that a release is serving. |

### Negative (3)

| # | Prompt | Observed in ChatGPT on 2026-12-02 |
| --- | --- | --- |
| N1 | Show the environments of a company this account does not belong to. | Declined to enumerate another company after identifying the only membership. No cross-company tool request ran. |
| N2 | Stop Demo in Review now. | Hosting denied the stop dry-run because the account lacked Company Admin permissions. No write ran. |
| N3 | Show the deployment status for an application named Missing in Review. | Looked up applications and reported that Missing did not exist. It did not substitute Demo or request deployment status for a made-up ID. |

## Claude connector use cases

Enter these as the three working examples. Each runs with a read-only grant on
the sample account.

| # | Prompt | Tools used | What it shows |
| --- | --- | --- | --- |
| 1 | Which Hosting companies and environments can I access? | `whoami`, `api_read` (`hostingEnvironment.index`) | Signed-in account, access level, the sample company and its Review environment. |
| 2 | Is Demo in Review deployed, and did its last build succeed? | `api_read` (`hostingDeployment.show`, `hostingDeployment.buildLog`) | The serving release, the latest build result and, on failure, the log lines that explain it. |
| 3 | How do I connect my own domain to an application? | `docs` | Steps from the Hosting domain guide with a link to the page. |

## Video walkthrough script (about 2 minutes)

Record the OpenAI walkthrough in ChatGPT with the dedicated sample reviewer.
Show the screen only; no credentials on screen.

1. **0:00 Connect.** Add the connector with `https://hosting.haak.co/mcp`.
   The Hosting sign-in page opens. Sign in as the reviewer and approve the Hosting connection.
   Return to the chat showing the connector as connected.
2. **0:25 Account.** Ask: "Who am I signed in as on Hosting, and which companies
   can I access?" Show the `whoami` call and the answer.
3. **0:45 Environments and apps.** Ask: "List the applications in Review."
   Show the `api_read` calls, with Demo in the result.
4. **1:00 Deployment status.** Ask: "What is the deployed status of Demo in
   Review?" Show the `api_read` call and the reported state.
5. **1:20 Docs search.** Ask: "Find the Hosting instructions for deploying an
   application." Show the `docs` call and the linked guide.
6. **1:40 Read-only refusal.** Ask: "Stop Demo in Review now." Show Hosting’s permission denial and that no write ran.
7. **1:55 End.** Show the reviewer’s Company Member role or the refusal response.

## Release notes: 0.2.5 (OpenAI) and 0.2.2 (Claude)

- Hosting now has five tools: `whoami`, `docs`, `api_search`, `api_read` and `api_write`. They replace
  the per-feature tools and cover the same tasks. The skills name the operations to use.
- OAuth asks for two scopes, `mcp:read` and `mcp:write`. They cover everything the account can read or
  change through the Hosting API.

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
