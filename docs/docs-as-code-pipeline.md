---
title: Docs-as-code pipeline
description: How this site is reviewed, tested, and deployed automatically with GitHub Actions, built with Claude Code.
sidebar_position: 2
sidebar_custom_props:
  icon: git-branch
---

# Docs-as-code pipeline

This portfolio is built and published the same way engineering teams ship software. Every change goes through a pull request, runs automated quality checks, and deploys only after the checks pass. I built the pipeline with [Claude Code](https://claude.com/claude-code), an AI coding agent, working from VS Code.

All of the configuration is public in the [GitHub repository](https://github.com/zombiebadger0-CT/Barbara_Portfolio). You can see each automated run in the [Actions tab](https://github.com/zombiebadger0-CT/Barbara_Portfolio/actions) and the review history in [pull requests](https://github.com/zombiebadger0-CT/Barbara_Portfolio/pulls?q=is%3Apr).

## How a change moves through the pipeline

1. **Write on a branch.** I make changes on a separate branch, never directly on the live site's `main` branch. Each commit message follows the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) format, such as `docs(cv): add 2026 contract role`, and a Git hook rejects a badly formatted message before it's committed.
2. **Push.** When I push the branch to GitHub, the [Docs checks workflow](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/.github/workflows/ci.yml) starts automatically.
3. **Run checks in parallel.** Ten checks run at the same time (see the next section).
4. **Open a pull request automatically.** If the branch doesn't have a pull request yet, the workflow opens one, using a [pull request template](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/.github/pull_request_template.md) with a review checklist.
5. **Report status.** The workflow comments on the pull request with a table of results. It mentions me, so GitHub sends a notification that the change is ready to merge or needs fixes.
6. **Merge.** Branch protection blocks merging into `main` until every check passes. Pull requests are squash merged, so each one becomes a single commit on `main`, with the pull request title as its message. A separate workflow checks the pull request itself: the title must follow Conventional Commits, and the description must include a **How to test** section with steps a reviewer can follow to confirm the change works.
7. **Deploy.** Merging starts the [deploy workflow](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages at [barbaramorach.me](https://barbaramorach.me).

## Automated checks

| Check | Tool | What it catches |
| --- | --- | --- |
| Build and link check | [Docusaurus](https://docusaurus.io/), and a [custom Node.js script](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/scripts/check-analytics.mjs) for analytics | Pages that fail to build, broken internal links, and pages missing the [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) script that counts visits. The deploy workflow runs the analytics check too, so the site can't go live without it. |
| Markdown lint | [markdownlint](https://github.com/DavidAnson/markdownlint) | Inconsistent Markdown formatting, such as heading levels and list spacing |
| Spell check | [CSpell](https://cspell.org/) | Typos, with a project dictionary for product names and proper nouns |
| Prose style | [Vale](https://vale.sh/) | Departures from the [Google developer documentation style guide](https://developers.google.com/style) |
| Old URL check | A [custom Node.js script](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/scripts/check-old-urls.mjs) | Links to the site's old `github.io` address, left over from before it moved to its custom domain |
| Color check | A [custom Node.js script](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/scripts/check-colors.mjs) | CSS colors that aren't in the site's [approved palette](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/src/css/palette.json) |
| Accessibility | [pa11y-ci](https://github.com/pa11y/pa11y-ci) with the [axe](https://github.com/dequelabs/axe-core) engine | Problems that fail [WCAG 2.1 level AA](https://www.w3.org/WAI/WCAG21/quickref/), such as low color contrast, links that look like plain text, and images without alt text. It opens every page in the site's sitemap in Chrome, using [Puppeteer](https://pptr.dev/), so new pages are checked automatically. |
| OpenAPI lint | [Redocly CLI](https://redocly.com/docs/cli/) | Errors and gaps in the cat shelter API's [OpenAPI file](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/api/openapi.yaml), using Redocly's strictest recommended rules |
| API docs test | A [custom Node.js script](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/scripts/test-api-docs.mjs) | API docs examples that no longer match what the API returns. See [API pipeline](#api-pipeline). |
| Pull request title | [commitlint](https://commitlint.js.org/) | Pull request titles that don't follow Conventional Commits. With squash merging, the title becomes the commit message on `main`. |
| Testing steps | A [custom Node.js script](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/scripts/check-pr-body.mjs) | Pull requests whose description doesn't explain how to test the change |
| Up-to-date PDFs | A [custom Node.js script](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/scripts/check-pdfs.mjs) | Changes to the CV or the battle card that don't update the matching PDF download, and a battle card that no longer fits on one page. A `pdf-not-needed` label skips it for edits that only affect the web page. |
| Commit messages | [commitlint](https://commitlint.js.org/) | Commit messages that don't follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). The `!` breaking-change marker is reserved for changes that break existing links, such as removing a page or changing its URL. |

Each tool's configuration is tuned for a Docusaurus site. For example, markdownlint treats the front-matter title and the page heading as the same title, and Vale allows first-person writing ("I" and "my"), which suits a portfolio. Comments in each configuration file explain why each rule is changed.

## API pipeline

The [cat shelter API sample](./api-docs/cat-shelter-api/index.md) is a working REST API, and its code and docs live in the same repository. A change to the API and the matching change to the docs go in one pull request and are tested together.

- **One source for the reference.** The [API reference](./api-docs/cat-shelter-api/reference/cat-shelter-api.info.mdx) is generated from one [OpenAPI file](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/api/openapi.yaml) during every build. Nobody edits the reference pages by hand, so they can't drift from the API description.
- **Tested examples.** The API docs test runs every `curl` example in the guides and compares the real response with the response the docs show. It also checks each response against the schemas in the OpenAPI file. On a pull request, the test runs against the API code from that branch, so a change that breaks an example fails before it reaches the live API.
- **Automatic deployment.** When a pull request that changes the API is merged, the [Deploy API workflow](https://github.com/zombiebadger0-CT/Barbara_Portfolio/blob/main/.github/workflows/deploy-api.yml) publishes it to [Cloudflare Workers](https://workers.cloudflare.com/) at `https://api.barbaramorach.me`. The workflow then checks that the live API responds and runs the docs test again against the live API.

## Why docs-as-code?

- **Quality at scale:** Automated checks catch routine errors, so human review can focus on accuracy and clarity.
- **Governance:** However many people write the content, the same automated rules check every change for style and quality. The result is consistent, predictable documentation that's easy to use for both people and AI tools.
- **Traceability:** Every change to the site has a pull request, a record of what was checked, and a timestamp. Conventional Commits make the history on `main` readable at a glance and ready for automated changelogs.
- **Safe publishing:** Nothing reaches the live site until it passes the checks.
- **AI-assisted, human-reviewed:** Claude Code wrote and tuned the pipeline. I directed the work, reviewed each change, and merged it.
