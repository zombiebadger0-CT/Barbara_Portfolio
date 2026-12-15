# Barbara's portfolio

My technical writing portfolio, built with [Docusaurus](https://docusaurus.io/).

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

Theme colors are in `src/css/custom.css`. Navigation, footer, and site
title are in `docusaurus.config.js`.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm start
```

The site opens at <http://localhost:3000> and reloads as you edit.

## Build

```bash
npm run build
```

The static site is written to `build/`.

## Quality checks

Every push to a branch runs automated checks in GitHub Actions
(`.github/workflows/ci.yml`), opens a pull request if needed, and comments
when it's ready to merge. Merging into `main` deploys the site to GitHub Pages
(`.github/workflows/deploy.yml`).

To run the Markdown and spelling checks locally:

```bash
npm run lint
```

If a real word is flagged as misspelled, add it to the `words` list in
`cspell.json`.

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

The rules are in `commitlint.config.mjs`.

To run the accessibility check locally (requires Google Chrome):

```bash
npm run build
npm run test:a11y
```

It tests every page in the sitemap against WCAG 2.1 AA. Settings are in
`.pa11yci.json`.

## Dependency updates

[Dependabot](https://docs.github.com/code-security/dependabot) checks every
Monday for new versions of the site's packages, the cat shelter API's packages,
and the GitHub Actions in the workflows (`.github/dependabot.yml`). It opens a
pull request for each update, and the docs checks run on it. Dependabot's pull
requests skip two rules: the **How to test** section, because the checks are
the test, and the commit message check on its own commits, because they quote
long release notes. Their titles are still checked.

The `overrides` section of `package.json` forces fixed versions of packages
that other packages depend on, where the package that depends on them hasn't
updated yet. It clears the critical `npm audit` warnings from Docusaurus.
When Docusaurus releases a version with the fixes, remove the overrides it no
longer needs.

Don't run `npm audit fix --force`. It installs older versions of Docusaurus
and the OpenAPI plugin, and breaks the site. The OpenAPI plugin and theme are
pinned to an exact version: after updating them, check the API reference pages
and run the accessibility check.

## Clean up merged branches

GitHub deletes a branch after its pull request is merged, but your local copy
stays. To remove every local branch that's already merged into `main`:

```bash
npm run clean:branches
```

It never deletes `main`, the branch you're on, or a branch with unmerged work.
