---
title: Websites and repos
description: Websites (other than this one!) that I've built using Claude Code and ChatGPT.
sidebar_position: 9
sidebar_custom_props:
  icon: globe
---

# Websites and repos

In addition to this site and its [GitHub repo](https://github.com/zombiebadger0-CT/Barbara_Portfolio), I build and maintain other documentation sites.

## Connecticut Cat Shelters

### Background

I'm active in animal welfare and rescue. I foster cats, adopt senior cats and dogs, and build insulated shelters for local feral cat caretakers. I also collect donated returnable cans and bottles for a fundraising project that gives [more than $26,000](https://www.instagram.com/p/DgENq5TPmKZ/) each year to [Protectors of Animals](https://poainc.org/) in East Hartford, CT.

### The problem

The shelter program had three communication problems:

- Telling feral cat caretakers that free shelters are available each winter.
- Telling donors which building materials are needed and where to bring them.
- Routing requests between me and another builder elsewhere in the state, so each caretaker reaches the closest volunteer.

### The solution

I built [ctcatshelters.org](https://ctcatshelters.org) with a docs-as-code workflow similar to the one behind this site. The source is in the [Feral_Cat_Shelters repo](https://github.com/zombiebadger0-CT/Feral_Cat_Shelters) on GitHub.

[![Home page of ctcatshelters.org: a tabby cat looks out of a snow-covered insulated shelter, next to the site title, Connecticut Cat Shelters, and the tagline, Free winter shelters for the feral community cats of Connecticut.](/img/websites/ct-cat-shelters-home.jpg)](https://ctcatshelters.org)

The site is a central directory, not a service provider. It states clearly that it doesn't offer trapping, neutering, or rescue. It's built around four user paths:

- **Request a shelter.** Caretakers find their nearest pickup hub (currently Terryville and Glastonbury). Each hub has its own email address named after its town, so requests go straight to the local volunteer.
- **Donate materials.** Donors see which upcycled materials are useful and where to drop them off (the Glastonbury hub). They can also use an Amazon wish list.
- **Build a shelter.** Downloadable instructions explain how to build a shelter and set it up so cats will use it.
- **Become a hub.** Other shelter builders are invited to join, so the network can grow town by town.

### Designed to scale

- **Town-based email addresses.** Hub addresses belong to towns, not people. If a volunteer leaves, the address is redirected, and nothing on the site or the printed flyers has to change.
- **Hubs set up in configuration.** Adding a hub takes one entry in `docusaurus.config.js`.
- **Automated quality checks.** Every change is checked for accessibility, broken links, spelling, and oversized images.

### Building the website

| Tool | What it is | How this project uses it |
| --- | --- | --- |
| [Docusaurus](https://docusaurus.io/) (v3.10) | A website builder that turns code and text into a finished website | Builds all four pages (Home, Request a Shelter, Donate Materials, Download Instructions). Site settings, the hub list, and contact details live in `docusaurus.config.js`. |
| [React](https://react.dev/) (v19) | A JavaScript library for building web pages from reusable pieces | Each page in `src/pages/` is a React file. Shared pieces, such as the email buttons, are in `src/components/`. |
| [Node.js](https://nodejs.org/) (v24 or later) and npm | Node.js runs JavaScript on your computer. npm installs the packages the site needs and runs its commands. | `npm install`, `npm start` (preview the site), `npm run build` (make the finished site in `build/`) |
| CSS modules | Style files that apply to one page only | Each page has a matching `.module.css` file. The site's colors are listed in the README. |

### Hosting and domain

| Tool | How this project uses it |
| --- | --- |
| GitHub | Stores the code, keeps its history, and hosts pull requests (proposed changes that get reviewed before they're added to the site). |
| GitHub Pages | Hosts the live website for free. |
| GitHub Actions | Runs tasks automatically. Every push to `main` builds and publishes the site ([`deploy.yml`](https://github.com/zombiebadger0-CT/Feral_Cat_Shelters/blob/main/.github/workflows/deploy.yml)). |
| [Cloudflare](https://www.cloudflare.com/) | Manages the domain ctcatshelters.org and its DNS settings, which tell browsers where the site lives. Cloudflare Email Routing forwards the hub addresses, such as `glastonbury@`, to volunteers' personal inboxes. |

### Automatic quality checks

These checks run on every pull request, in [`pr-checks.yml`](https://github.com/zombiebadger0-CT/Feral_Cat_Shelters/blob/main/.github/workflows/pr-checks.yml) and [`pr-title.yml`](https://github.com/zombiebadger0-CT/Feral_Cat_Shelters/blob/main/.github/workflows/pr-title.yml). A pull request can't be merged until they all pass.

| Tool | What it checks |
| --- | --- |
| Docusaurus build | That the site builds and the links between its pages work |
| [CSpell](https://cspell.org/) | Spelling. Correct words it doesn't recognize, such as town names, go in `.github/project-words.txt`. |
| [Vale](https://vale.sh/), with the [Google developer documentation style guide](https://developers.google.com/style) | Writing style. Settings are in `.vale.ini`. Exclamation points only produce a warning. |
| [lychee](https://lychee.cli.rs/) | That every link on the site works. It also runs every Monday to catch outside sites that have broken. |
| [pa11y-ci](https://github.com/pa11y/pa11y-ci) | Accessibility (WCAG 2 AA): color contrast, image alt text, and button labels. Settings are in `.pa11yci.json`. |
| Image size check (a short script) | That no image is over 500 KB |
| [action-semantic-pull-request](https://github.com/amannn/action-semantic-pull-request) | That pull request titles follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), for example `feat: add Bristol hub` |

[Dependabot](https://docs.github.com/en/code-security/dependabot) also opens a pull request every week to update packages (`dependabot.yml`).

### Editing and day-to-day work

| Tool | How this project uses it |
| --- | --- |
| VS Code | Editing files and running commands in its terminal |
| Git | Tracks changes. You work on a branch (a separate copy of the code) and merge it into `main` through a pull request. |
| [Claude Code](https://claude.com/claude-code) | Helps write changes, run the checks, and open pull requests |
