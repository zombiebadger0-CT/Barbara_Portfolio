// commitlint settings: checks that commit messages and pull request titles
// follow the Conventional Commits specification.
// Spec: https://www.conventionalcommits.org/en/v1.0.0/
// Rule reference: https://commitlint.js.org/reference/rules.html
//
// Format:  <type>[optional scope][!]: <description>
// Example: docs(cv): add 2026 contract role
//
// Which type to use on this site:
//   docs      New or edited writing: portfolio samples, CV, blog, About page
//   feat      A new site feature, such as a new page layout or component
//   fix       A bug fix, such as a broken layout or a wrong link
//   style     Visual design only: colors, fonts, spacing (CSS)
//   ci        GitHub Actions workflows and automated checks
//   build     Docusaurus configuration, dependencies, and build tooling
//   chore     Housekeeping that doesn't change the site, such as dictionaries
//   refactor  Code restructuring that doesn't change what visitors see
//   revert    Undoing an earlier commit
//
// Add "!" before the colon only for a breaking change: something that breaks
// existing links to the site, such as removing a page or changing its URL.
// Example: docs!: move writing samples from /docs to /portfolio

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Limit types to the list above (drops "perf" and "test", which this
    // site doesn't use).
    'type-enum': [
      2,
      'always',
      ['build', 'chore', 'ci', 'docs', 'feat', 'fix', 'refactor', 'revert', 'style'],
    ],
  },
};
