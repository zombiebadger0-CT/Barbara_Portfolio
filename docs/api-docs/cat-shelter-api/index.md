---
title: "Cat shelter API: case study"
description: How I planned, built, and documented a live sandbox REST API with Claude Code, and the documentation decisions behind it.
---

# Cat shelter API: case study

I built a small REST API and its developer documentation with [Claude Code](https://claude.com/claude-code), an AI coding agent. This page explains the decisions behind the documentation and how I used Claude Code to build and review it.

The finished product is the [cat shelter API documentation](overview.md), written for developers.

## The project

- **The API:** a sandbox REST API for a fictional cat shelter, with four endpoints to list, get, add, and remove cats. It's live at `https://api.barbaramorach.me`, so readers can send real requests.
- **The documentation:** an overview, a quickstart, an errors reference, and an API reference with a panel for sending live requests.
- **The pipeline:** the API deploys automatically, and the documentation goes through the same automated checks as the rest of this site. See [Docs-as-code pipeline](../../docs-as-code-pipeline.md).

## Documentation decisions

**One source for the API reference.** I described the API in a single [OpenAPI file](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/api/openapi.yaml), the industry-standard format for REST APIs. The reference pages are generated from that file during every build, so the reference can't drift away from the API description.

**A sandbox API.** The API always returns the same five cats, and requests to add or remove a cat return realistic responses without saving anything. Every reader gets the same results as the examples, and every example in the docs is real output from the live API.

**Errors designed for code and for people.** Every error has a stable `error` code for programs to check, and a `message` that tells a person what went wrong and what to do next.

**A page type for each need.** Developers arrive with different questions, so each question has its own page:

| Question | Page |
| --- | --- |
| What is this API, and how do I connect to it? | Overview |
| How do I make my first request? | Get started |
| Why did my request fail? | Errors |
| What does this endpoint accept and return? | Reference |

**Focused code samples.** The reference shows each request in curl, Python, and Node.js. curl comes first, to match the quickstart, and three languages keep the samples easy to maintain.

## How I used Claude Code

I directed the work, reviewed every change, made edits to content and UX when appropriate, and tested each step locally before it was committed. Claude Code wrote the code and drafts, ran checks, and fixed the problems that the checks found.

The work went through reviewed pull requests, one step at a time:

1. [The API](https://github.com/zombiebadger0-CT/Barbara_Portfolio/pull/25), written in JavaScript for Cloudflare Workers.
2. [Automatic deployment](https://github.com/zombiebadger0-CT/Barbara_Portfolio/pull/26) to Cloudflare, with a check that the live API responds after every deployment.
3. The documentation, with the generated API reference.

The deployment follows the principle of least privilege: the Cloudflare API token can change only Workers on one domain, is stored as an encrypted GitHub secret, and expires after one year.

## Problems found and fixed

The automated checks caught problems before they reached the live site:

- **Style:** Vale flagged a title-case heading, "Cat Shelter API." It was fixed to sentence case, which the Google developer documentation style guide requires.
- **Accessibility:** the accessibility check (pa11y with axe, testing against WCAG 2.1 AA) failed six pages when I added the API reference plugin:
  - Text in the plugin's "required" labels, type names, and response code tabs didn't have enough color contrast.
  - The site's code highlighting colors also had low contrast. This was a site-wide problem that the API pages revealed.
  - Some lists contained `<div>` elements instead of `<li>` elements, which confuses screen readers. I fixed this with small wrapper components instead of editing the plugin, so plugin updates don't undo the fix.

  After the fixes, every page on the site passes.

I found usability issues with running the API and had helper text added to clarify the process.

I also tested the **Send API Request** panel from the published reference against the live API, including an expected `404` error for a cat that doesn't exist.
