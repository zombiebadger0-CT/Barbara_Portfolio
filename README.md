# Barbara's portfolio

My technical writing portfolio, built with [Docusaurus](https://docusaurus.io/)
and live at <https://barbaramorach.me>.

## What this is

This technical writing portfolio is built and published the same way
engineering teams ship software. Every change goes through a pull request,
runs automated quality checks, and deploys only after the checks pass. I built
the pipeline with Claude Code, an AI coding agent, working from VS Code.

## How I built it

I decided what to build and directed the work. Claude Code suggested
approaches, wrote the code and first drafts, and ran the checks. I reviewed and
tested every change before it was committed, and edited the writing where it
needed it.

For full transparency, I've called out which tools I use directly, and which
tools I use in the quality checks and the CI/CD pipeline because Claude Code
recommended them. See
[What tools and skills does Barbara use?](https://barbaramorach.me/help/tools-and-skills).

For the full pipeline, see
[Docs-as-code pipeline](https://barbaramorach.me/portfolio/docs-as-code-pipeline).

## Where content goes

| Page          | URL                                             | Edit this                 |
| ------------- | ----------------------------------------------- | ------------------------- |
| Homepage      | `/`                                             | `src/pages/index.js`      |
| About         | `/about`                                        | `src/pages/about.md`      |
| CV            | `/cv`                                           | `cv/cv.md`                |
| Portfolio     | `/portfolio`                                    | Markdown files in `docs/` |
| Blog          | `/blog`                                         | Markdown files in `blog/` |
| API reference | `/portfolio/api-docs/cat-shelter-api/reference` | `api/openapi.yaml`        |

The API reference pages are generated from `api/openapi.yaml` every time you
run `npm start` or `npm run build`, so don't edit the files in
`docs/api-docs/cat-shelter-api/reference/`. They aren't committed. To
regenerate them by hand, run `npm run gen:api`. The API itself is in `api/`;
see `api/README.md`.

Theme colors are in `src/css/custom.css` (see [Colors](#colors)).
Navigation, footer, and site title are in `docusaurus.config.js`.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm start
```

The site opens at <http://localhost:3000> and reloads as you edit.

## Commit messages

Commit messages and pull request titles follow
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```text
<type>[optional scope][!]: <description>

docs(cv): add 2026 contract role
fix: correct broken link on the About page
```

| Type       | Use it for                                                  |
| ---------- | ----------------------------------------------------------- |
| `docs`     | New or edited writing: samples, CV, blog, About page        |
| `feat`     | A new site feature, such as a new page layout or component  |
| `fix`      | A bug fix, such as a broken layout or a wrong link          |
| `style`    | Visual design only: colors, fonts, spacing                  |
| `ci`       | GitHub Actions workflows and automated checks               |
| `build`    | Docusaurus configuration, dependencies, and build tooling   |
| `chore`    | Housekeeping, such as adding words to the spelling list     |
| `refactor` | Code restructuring that doesn't change what visitors see    |
| `revert`   | Undoing an earlier commit                                   |

Start the description with a lowercase letter. Add `!` before the colon only
for a breaking change: a change that breaks existing links to the site, such
as removing a page or changing its URL (`docs!: move samples to /portfolio`).

Three places check the format:

- **On your computer:** a Git hook (installed by `npm install`) rejects a
  badly formatted message when you commit, before anything is pushed.
- **On every push:** the Commit messages check in CI tests every commit on the
  branch that isn't in `main` yet. To run it locally: `npm run lint:commits`.
- **On the pull request:** the PR title check runs when a title is edited.
  Pull requests are squash merged, so the title becomes the commit on `main`.

The rules are in `commitlint.config.mjs`.

## Pull request requirements

Branch protection on `main` blocks merging until every check passes. That
includes three checks on the pull request itself
(`.github/workflows/pr-checks.yml`):

- **PR title follows Conventional Commits** (see the previous section).
- **PR description has testing steps:** the **How to test** section of the
  description must list how to confirm the change works, even if it's only
  "run `npm start` and open the changed page." The template's instructions,
  which are HTML comments, don't count.
- **PDFs are up to date:** if a pull request changes a page that has a
  downloadable PDF, it must update the PDF too (`scripts/check-pdfs.mjs`):
  - CV (`cv/cv.md`): export the CV from Pages to Word, then from Word to PDF,
    and save it as `static/files/barbara-morach-cv.pdf`.
  - Battle card (`docs/sales-enablement/battle-card.md`): run
    `npm run pdf:battle-card`. The check also fails if the battle card no
    longer fits on one page.

  If a change only affects the web page, add the `pdf-not-needed` label to the
  pull request to skip the check. To run it locally, on your branch:
  `node scripts/check-pdfs.mjs`.

When the Docs checks workflow opens a pull request for you, the pull request
checks don't start until you edit the description. Fill in **How to test** and
save, and the checks run.

## Quality checks

Every push to a branch runs automated checks in GitHub Actions
(`.github/workflows/ci.yml`), opens a pull request if needed, and comments
when it's ready to merge. Merging into `main` deploys the site to GitHub Pages
(`.github/workflows/deploy.yml`).

To run the Markdown, spelling, old URL, color, and OpenAPI checks locally:

```bash
npm run lint
```

If a real word is flagged as misspelled, add it to the `words` list in
`cspell.json`.

To run the accessibility check locally (requires Google Chrome):

```bash
npm run build
npm run test:a11y
```

It tests every page in the sitemap against WCAG 2.1 AA. Settings are in
`.pa11yci.json`.

## API docs checks

Two checks keep the cat shelter API docs accurate:

- **OpenAPI lint** checks `api/openapi.yaml` with
  [Redocly CLI](https://redocly.com/docs/cli/), using its recommended rules
  with every warning treated as an error. The rules are in `redocly.yaml`.
  Exceptions for one location in the file go in `.redocly.lint-ignore.yaml`,
  with a comment that says why. To run it locally: `npm run lint:api`.
- **API docs test** (`scripts/test-api-docs.mjs`) runs every `curl` example
  in `docs/api-docs/cat-shelter-api` and checks that the API's response
  matches the response shown in the docs: the status code, any headers shown,
  and every JSON field shown. A list in the docs can be shorter than the real
  list, so a shortened example still passes.

  It also checks every real response against `api/openapi.yaml`, which is
  called contract testing. The status code must be one that the OpenAPI file
  lists for the operation, and the whole JSON body must match the response
  schema, so every required field must be present with the right type. This
  catches problems the docs examples don't show, such as a cat with no name
  in the full list of cats.

  In CI, the test runs against the API code on the branch, started on the
  runner with `wrangler dev`, so changes to the API and the docs are tested
  together. After a merge, the Deploy API workflow runs it again against the
  live API.

To test the docs against the live API:

```bash
npm run test:api-docs
```

To test them against the API code on your computer, start the API in one
terminal (`cd api`, then `npm run dev`), and in another terminal, from the
project folder, run:

```bash
API_BASE_URL=http://localhost:8787 npm run test:api-docs
```

## Colors

The site uses one palette:

| Color         | Hex       | Role       | Use                                                        |
| ------------- | --------- | ---------- | ---------------------------------------------------------- |
| Deep Charcoal | `#0B0F14` | Primary    | Dark surfaces (navbar, footer, home page banner), headings |
| Slate Blue    | `#243447` | Secondary  | Body text, links, buttons                                  |
| Cool Gray     | `#6B7A8F` | Supporting | Borders, link underlines, muted details                    |
| Acid Green    | `#C6FF00` | Accent     | Accent lines and highlights                                |
| Soft Gray     | `#F4F6F8` | Background | Page background                                            |

Rules:

- In CSS, use the palette variables in `src/css/custom.css`, such as
  `var(--site-slate)` and `var(--site-acid)`, instead of typing hex codes.
- Use Acid Green as text only on dark surfaces. On light backgrounds it's
  unreadable, so use it there only for lines, edges, and highlights.
- For small text in Cool Gray, use the darker `#55657A`, which meets the WCAG
  AA contrast ratio.
- Docusaurus's built-in colors (such as the teal of info boxes and
  collapsible sections) are replaced with palette colors in `custom.css`.

### When to use the palette, and when not to

- **Palette first.** Custom elements that hold content, such as cards, boxes,
  panels, collapsible sections, and banners, always try the palette first,
  or a shade or tint of a palette color.
- **Standard API documentation wins.** Standard API documentation colors,
  such as GET, POST, and DELETE method colors, response code colors, and
  required or deprecated markers, always take precedence over the palette.
  Readers expect them, and they carry meaning.
- **Labels that need to stand out.** Small tags or labels that must be told
  apart at a glance, such as the team tags on the Recommendations page, can
  use colors outside the palette.

No other exceptions are allowed.

### The color check

`src/css/palette.json` lists every color the CSS may use: the palette, the
shades and tints made from it (`derived`), and the exceptions. Each exception
must have a `kind` of `api-standard` or `label` and a `use` that says where
it's used. The color check fails if a CSS file uses any color that isn't
listed, or if an exception has no allowed kind:

```bash
npm run lint:colors
```

To add a color, first try a shade or tint of a palette color and add it to
`derived`. Add it to `exceptions` only if it fits one of the two allowed
kinds.

## Build

```bash
npm run build
```

The static site is written to `build/`.

## Clean up merged branches

GitHub deletes a branch after its pull request is merged, but your local copy
stays. To remove every local branch that's already merged into `main`:

```bash
npm run clean:branches
```

It never deletes `main`, the branch you're on, or a branch with unmerged work.

## Dependency updates

[Dependabot](https://docs.github.com/code-security/dependabot) checks every
Monday for new versions of the site's packages, the cat shelter API's packages,
and the GitHub Actions in the workflows (`.github/dependabot.yml`). It opens a
pull request for each update, and the docs checks run on it. Dependabot's pull
requests skip three rules:

- The **How to test** section, because the checks are the test.
- The commit message check on its own commits, because they quote long
  release notes.
- The lowercase rule for titles, because Dependabot always starts the
  description with `Bump`, for example
  `build(deps): Bump cspell from 10.5.1 to 10.7.0`. The exception in
  `commitlint.config.mjs` matches only that title format.

The `overrides` section of `package.json` forces fixed versions of packages
that other packages depend on, where the package that depends on them hasn't
updated yet. It clears the critical `npm audit` warnings from Docusaurus.
When Docusaurus releases a version with the fixes, remove the overrides it no
longer needs.

Don't run `npm audit fix --force`. It installs older versions of Docusaurus
and the OpenAPI plugin, and breaks the site. The OpenAPI plugin and theme are
pinned to an exact version: after updating them, check the API reference pages
and run the accessibility check.

## Analytics

The live site counts visits with
[Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/). View the
numbers in the Cloudflare dashboard, under **Analytics & Logs > Web Analytics**.
The [Privacy page](https://barbaramorach.me/privacy) tells visitors what's
counted.

The script that counts visits is added in `docusaurus.config.js`, only when the
build runs with `ENABLE_ANALYTICS=true`. The deploy workflow sets it, so only
the live site counts visits. Local builds, `npm start`, and the accessibility
check leave the script out, so they don't add visits.

The Build and link check, and the deploy workflow, run
`scripts/check-analytics.mjs`, which fails if any page is missing the script.
To run it locally:

```bash
ENABLE_ANALYTICS=true npm run build
npm run test:analytics
```

Then run `npm run build` again before `npm run serve`, so your own local visits
aren't counted.
