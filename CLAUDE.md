# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Purpose of this project

- This repository is a **Docusaurus portfolio website**.
- The goal is a working, publicly hosted site that the user can link to from their resume and share with recruiters during a job search.
- Everything on the site should be polished and professional.
- **Hosting:** the site will be hosted on **GitHub Pages**. Docusaurus builds the site, and GitHub Pages publishes it online.

## What the portfolio should showcase

- The user wants to show that they can use **Claude Code to build docs-as-code pipelines**.
- Help build and document that pipeline, including:
  - **Code review**: setting up pull requests and review requests properly (for example, PR templates and branch protection).
  - **Testing**: automated checks such as build checks, broken-link checks, prose and style linting (for example, Vale or markdownlint), and spell checking.
  - **CI/CD**: automated workflows (for example, GitHub Actions) that run the checks and deploy the site.

## Commit messages and pull request titles

- Follow **Conventional Commits** (rules in `commitlint.config.mjs`, documented in the README). A Git hook and CI reject anything else.
- Format: `<type>[optional scope][!]: <description>`, with the description starting lowercase (for example, `docs(cv): add 2026 contract role`). This is the one place sentence case doesn't apply.
- Add `!` **only** for a breaking change: a change that breaks existing links to the site, such as removing a page or changing its URL. Don't add it to every commit.
- Pull requests are squash merged, so the PR title becomes the commit on `main`. Keep the title in the same format.
- Every PR description needs a filled-in **How to test** section (a required check enforces it). When you open or update a PR, write concrete steps, such as the `npm start` URL to open and what to look for.

## Colors

- Use only the site palette: Deep Charcoal `#0B0F14`, Slate Blue `#243447`, Cool Gray `#6B7A8F`, Acid Green `#C6FF00`, and Soft Gray `#F4F6F8`. Details and rules are in the README's **Colors** section.
- In CSS, use the `--site-*` variables in `src/css/custom.css` instead of hex codes.
- **Custom elements that hold content** (cards, boxes, panels, collapsible sections, banners) must always try the palette first, or a shade or tint of it.
- **Standard API documentation colors always take precedence over the palette**: HTTP method colors (GET, POST, DELETE), response code colors, and required or deprecated markers.
- **Small tags or labels that need to stand out** from each other (such as the Recommendations team tags) may use colors outside the palette.
- `src/css/palette.json` lists every allowed color. Exceptions need a `kind` of `api-standard` or `label`. `npm run lint:colors` (also run in CI) fails on any unlisted color or any exception without an allowed kind. Don't add a color there without asking the user first.
- When adding a Docusaurus feature that brings its own colors (admonitions, tabs, badges), check that it matches the palette.

## Writing style: sentence-case headings

- All content follows the **Google developer documentation style guide**, which Vale enforces in CI.
- **Headings and titles always use sentence case**: capitalize only the first word and proper nouns (for example, "Print documentation for clinical robotics", not "Print Documentation for Clinical Robotics").
- **Automatically correct heading case** whenever you create or edit content, even if the user writes a heading in title case or all caps. Don't ask first; fix it and mention the change.
- This applies to:
  - Markdown headings (`#`, `##`, `###`, and so on).
  - Frontmatter `title:` and `sidebar_label:` values. Vale doesn't check these, so fix them by hand.
  - Headings and card titles in React pages and components (for example, `src/pages/index.js`).
- Keep proper nouns capitalized (names, companies, products such as GitHub, Docusaurus, Pfizer). If Vale flags a proper noun, add it to `.github/styles/config/vocabularies/Portfolio/accept.txt` instead of lowercasing it.
