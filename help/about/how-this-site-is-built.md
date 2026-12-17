---
slug: /how-this-site-is-built
title: How is this site built and published?
sidebar_label: How this site is built
sidebar_position: 2
description: This site is written in Markdown, built with Docusaurus, checked automatically by GitHub Actions on every change, and published to GitHub Pages.
keywords:
  - docs-as-code
  - docs as code
  - CI/CD
  - continuous integration
  - pipeline
  - GitHub Pages
  - pull request
  - automation
  - linting
---

# How is this site built and published?

This site is written in Markdown, built with [Docusaurus](https://docusaurus.io/), and published to GitHub Pages. Every change is checked automatically before it goes live. This approach is called *docs-as-code* where documentation is written, reviewed, tested, and released with the same tools and steps that engineering teams use for software.

I built the whole setup with [Claude Code](https://claude.com/claude-code), an AI coding agent. I decided what to build and directed the work. Claude Code suggested approaches, wrote the code and first drafts, and ran the checks. I reviewed and tested every change before it was committed, and edited the writing where it needed it.

## How a change goes live

1. **Write.** I edit a page in Markdown, a plain-text format, on a separate copy of the site called a branch. The live site isn't affected.
1. **Check.** When I push the change to GitHub, automated checks start. They look for broken links, typos, style guide problems, formatting errors, and accessibility issues.
1. **Review.** The change becomes a pull request: a proposed change that can be reviewed an SME (in this case that's just me) before it's accepted. It can't be accepted until every preset required check passes.
1. **Publish.** When the pull request is merged, GitHub builds the site and publishes it within a few minutes.

## What the checks catch

- **Style:** Vale checks the writing against the [Google developer documentation style guide](https://developers.google.com/style).
- **Spelling:** CSpell finds typos.
- **Formatting:** markdownlint finds inconsistent Markdown.
- **Broken links:** the Docusaurus build fails if a link points to a page that doesn't exist.
- **Accessibility:** pa11y and axe test every page against WCAG 2.1 level AA, the web accessibility standard, and catch problems such as low color contrast.
- **API docs:** a test runs the examples in the [cat shelter API](/portfolio/api-docs/cat-shelter-api) docs and fails if they no longer match what the live API returns.

## Learn more

For the full list of checks, the tools behind them, and why the approach matters, see [Docs-as-code pipeline](/portfolio/docs-as-code-pipeline). The configuration and the history of every change are public in the [GitHub repository](https://github.com/zombiebadger0-CT/Barbara_Portfolio).
