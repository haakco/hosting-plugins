# HaakCo Plugins

Connect your assistant to [HaakCo Hosting](https://hosting.haak.co). Sign in with
your Hosting account and grant the access you want the assistant to have.

## Codex

```sh
codex plugin marketplace add haakco/hosting-plugins
codex plugin add haakco-hosting@haakco-plugins
```

In Codex desktop, you can also choose **HaakCo Plugins** in the Plugins
Directory and install **HaakCo Hosting**.

## Claude Code

```sh
claude plugin marketplace add haakco/hosting-plugins
claude plugin install haakco-hosting@haakco-plugins
```

In Claude Code, open `/mcp` and follow the sign-in prompts for HaakCo Hosting.

## Claude Desktop or Claude on the web

[Add Hosting as a web connector](https://hosting.haak.co/docs/mcp-setup-other).

## Check the connection

Ask your assistant “Use Hosting to tell me which companies I can access.”

## Things to ask

The plugin includes skills for common Hosting tasks. Ask in plain words:

| Ask | What happens |
| --- | --- |
| “Get me started with Hosting.” | Shows your account, access level, companies and applications. |
| “Write a hosting.yaml for this project.” | Drafts a reviewable configuration against the current schema. Nothing is applied. |
| “Why did my last deploy fail?” | Names what is serving and what failed, quotes the build log and gives the next step. |
| “Is my site ready to launch?” | Lists what is verified, what is broken and what could not be checked. |
| “Connect example.com to my app.” | Shows the DNS records Hosting expects and checks DNS and HTTPS. |
| “Set up email for example.com.” | Walks through domain, mailboxes and mail-client settings. |

When you connect, you choose full access or read only, and all your companies or only some. Hosting enforces
that on every call. Your assistant's own settings decide when it asks before a change.

[Hosting documentation](https://hosting.haak.co/docs/mcp) ·
[Support](https://hosting.haak.co/contact) ·
[Privacy policy](https://hosting.haak.co/privacy)
