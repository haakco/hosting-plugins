---
name: hosting-yaml
description: Create or update a HaakCo Hosting hosting.yaml configuration for a project. Use when the user wants to deploy a project to Hosting, add a database, storage, worker, schedule or domain to hosting.yaml, or asks why their configuration is rejected.
---

# Create or update hosting.yaml

1. Read the requirements first. Call `docs` with `configuration` and read the full section on the
   format and the worked example. Search `docs` again for the runtime, database or storage the
   project needs. Do not write fields from memory.
2. Inspect the project when you can see its files: language and framework, build and start
   commands, web root, workers, schedules, databases, caches, uploads that must persist and the
   environment variables it reads. In chat, ask only for what you cannot infer.
3. If the environment already has a configuration, read it with `api_search` (query
   `configuration`) and `api_read`. Preserve every setting outside the request.
4. Draft the document against the newest schema listed in the configuration guide
   (`https://hosting.haak.co/api/v1/hosting/schemas/<version>`). Start from the closest official
   example. Reference secrets through Hosting's secret controls; never put a password, token or key
   in the file or the chat.
5. Validate the draft against that schema. Then show it as a diff, list each assumption and each
   missing input, and stop for review.

Saving, applying, building and deploying are separate approved steps. Do not take them as part of
drafting the file.
