<!--
Pull request title: use the Conventional Commits format. With squash merging,
the title becomes the commit message on main.
  <type>[optional scope][!]: <description in lowercase>
  Example: docs(cv): add 2026 contract role
Types: docs, feat, fix, style, ci, build, chore, refactor, revert.
Add "!" only if the change breaks existing links (a page is removed or its URL changes).
-->

## Summary

<!-- What does this change, and why? -->

## How to test

<!--
Required: a check fails until this section has real steps. List how a reviewer
can confirm the change works, even if it's simple. For example:
1. Run `npm start` and open http://localhost:3000/cv.
2. Check that the new role appears at the top of the Experience section.
-->

## Type of change

- [ ] New writing sample
- [ ] Edit to existing content
- [ ] Site design or configuration
- [ ] Docs pipeline (CI/CD, checks, tooling)

## Checklist

- [ ] The site builds with no broken links (`npm run build`)
- [ ] Markdown and spelling checks pass (`npm run lint`)
- [ ] Commit messages and this title follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [ ] If a page was removed or its URL changed, the title uses `!` to mark a breaking change
- [ ] I previewed the changed pages locally (`npm start`)
- [ ] New images have alt text

Automated checks run on every push. A bot comment on this pull request says when it's ready to merge.
