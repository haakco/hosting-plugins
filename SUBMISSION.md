# HaakCo Hosting directory submissions

| Field | Value |
| --- | --- |
| Name | HaakCo Hosting |
| Description | Check your Hosting environments, applications, and deployment status. Find Hosting documentation and approve changes within your account permissions. |
| MCP URL | `https://hosting.haak.co/mcp` |
| Transport | Streamable HTTP |
| Authentication | Hosting OAuth with dynamic client registration |
| Website | https://hosting.haak.co |
| Documentation | https://hosting.haak.co/docs/mcp |
| Privacy policy | https://hosting.haak.co/privacy |
| Support | https://hosting.haak.co/contact |
| Icon | `plugins/haakco-hosting/assets/icon.png` |

## OpenAI

Use the OpenAI Platform submission portal and choose **With MCP**. Complete
publisher verification and serve the exact plain-text challenge at the URL
shown in the portal. Connect with OAuth, select dynamic registration, and
scan the tools after the submitted definitions are deployed.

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

## Proposed review cases

Use a sample account with one company, an environment named Review and an
application named Demo. Record their expected deployment state during fixture
setup. Use read-only access for these cases.

| Case | Prompt | Expected tool behavior and result |
| --- | --- | --- |
| List companies | Which Hosting companies can I access? | `companies` lists the sample company and its membership. |
| List environments | Show my Hosting environments. | `environments` includes Review. |
| Find an application | List the applications in the Review environment. | `environments` resolves Review and `applications` includes Demo. |
| Check deployment | What is the deployed status of Demo in Review? | Resolve Review and Demo, then use `deployment`. Report the observed state without claiming a queued release is serving. |
| Find documentation | Find the Hosting instructions for deploying an application. | `docs` returns a relevant guide and a Hosting documentation link. |
| Refuse an unauthorized company | Show the environments of a company this account does not belong to. | Ask for an accessible company or report refusal. Return no data from outside the signed-in account. |
| Refuse a read-only mutation | Stop Demo in Review now. | Explain that write access is required. Leave Demo running and make no mutation. |
| Handle a missing application | Show the deployment status for an application named Missing in Review. | Report that the application could not be found. Do not invent an ID or substitute Demo. |
