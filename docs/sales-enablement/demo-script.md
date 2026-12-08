---
title: Portfolio demo script
description: A script for a live, screen-shared walkthrough of this portfolio, with 2-minute and 10-minute versions, audience talk tracks, and objection handling.
sidebar_position: 2
---

# Portfolio demo script

Use this script to walk someone through [barbaramorach.me](https://barbaramorach.me) on a screen share: in a recruiter screen, an interview, or a portfolio review. It has two versions:

- **The 2-minute version,** for a recruiter screen or the start of an interview.
- **The 10-minute version,** for a panel interview or a dedicated portfolio review.

Both versions follow the same order, so you can start short and go deeper when the viewer asks for more. To tailor the demo, use the talk tracks for each audience in [Portfolio user personas](user-personas.md).

## Goal of the demo

Show that I write clear documentation for any audience, and that I build the tooling that keeps it accurate. End every demo with an agreed next step, such as the next interview, a request for a sample, or an introduction to the hiring manager.

## Key messages

Every version of the demo comes back to three messages:

1. **I write for the reader in front of me:** machine operators, developers, customers, and sales teams.
2. **I build docs-as-code pipelines with Claude Code,** so routine quality checks run automatically and review time goes to accuracy.
3. **I connect documentation to business results,** such as ticket deflection, self-service adoption, and release readiness.

## Before the demo

1. Find out who's attending and what their roles are. Pick the matching persona from [Portfolio user personas](user-personas.md).
2. Open these tabs, in this order:
   1. The [home page](/)
   2. The [docs-as-code pipeline](../docs-as-code-pipeline.md) page
   3. The repository's [Actions tab](https://github.com/zombiebadger0-CT/Barbara_Portfolio/actions)
   4. The [Cat shelter API case study](../api-docs/cat-shelter-api/index.md)
   5. The [List all cats](../api-docs/cat-shelter-api/reference/list-cats.api.mdx) reference page
   6. [User guides and posters](../printed-documentation.mdx)
   7. The [Portfolio battle card](battle-card.md)
   8. The [CV](/cv)
3. Check that the site loads and that the API responds. Open `https://api.barbaramorach.me/cats` in a browser. You should see a list of five cats.
4. Turn off notifications, close unrelated tabs, and zoom the browser to 125% so text is readable on a shared screen.
5. Have the PDF CV ready to send in the chat.

## Two-minute version

| Step | Show | Say |
| --- | --- | --- |
| 1 | The home page | "I'm a senior technical writer and product enablement manager. I built this site the way engineering teams ship software, so the site itself is a sample." |
| 2 | The docs-as-code pipeline page | "Every change goes through a pull request and automated checks for spelling, style, broken links, and accessibility before it's published. I built the pipeline with Claude Code." |
| 3 | The Cat shelter API case study | "This is a live API that I documented from one OpenAPI file, so the reference can't drift from the API. Every example is real output." |
| 4 | The Sales enablement samples page | "I also build sales enablement. These samples treat my portfolio as the product: buyer personas, a demo script, and a one-page battle card. This walkthrough follows that script." |
| 5 | The CV | "Everything's summarized in my CV, with recommendations from coworkers. Which of these is closest to the work your team needs?" |

The question at the end of step 5 turns the demo into a conversation. Use the answer to choose where to go deeper.

## Ten-minute version

### 1. Home page (1 minute)

**Show:** the home page banner and the four section cards.

**Say:** "I'm Barbara Morach. I'm a senior technical writer and product enablement manager, and I've worked in regulated industries, such as medical devices and pharma, and in SaaS. This site is both my portfolio and a working sample: it's built with Docusaurus, reviewed through pull requests, and tested automatically before anything is published."

**Transition:** "Let me start with how the site is built, because it shapes everything else you'll see."

### 2. Docs-as-code pipeline (2 minutes)

**Show:** the [docs-as-code pipeline](../docs-as-code-pipeline.md) page. Scroll to the **Automated checks** table. Then switch to the [Actions tab](https://github.com/zombiebadger0-CT/Barbara_Portfolio/actions) and open a recent run.

**Say:** "Every change starts on a branch and goes through a pull request, like code. The checks run automatically: the build, a link check, spelling, the Google developer documentation style guide through Vale, and an accessibility check against WCAG 2.1 AA. Nothing reaches the live site until every check passes. I built this pipeline with Claude Code. I directed the work and reviewed every change."

**Ask:** "How does your team review and publish documentation today?"

**Transition:** "The same pipeline publishes my API documentation sample."

### 3. Cat shelter API (2 minutes)

**Show:** the [case study](../api-docs/cat-shelter-api/index.md), scrolled to **Documentation decisions**. Then open the [List all cats](../api-docs/cat-shelter-api/reference/list-cats.api.mdx) reference page and send a live request from the request panel.

**Say:** "I built a small sandbox API and documented it for developers. The reference pages are generated from one OpenAPI file during every build, so they always match the API. The errors are written for both code and people: each one has a stable code for programs and a message that says what to do next. And because the API is live, every example in the docs is real output, like this one."

**If the request fails:** say, "That's a good reason to have an errors page," and open the [errors reference](../api-docs/cat-shelter-api/errors.md). Check the API after the demo.

**Transition:** "API docs are one kind of reader. Here's a very different one."

### 4. User guides and posters (1.5 minutes)

**Show:** [User guides and posters](../printed-documentation.mdx). Open the user guide in the viewer and page through two or three spreads.

**Say:** "This is a regulated print project: user manuals for Propel, a robotic system that processes clinical specimens for LabCorp. I ran the system myself and interviewed the engineers. I wrote two manuals, one for operators and one for super users who handled error recovery on weekends without a technician on site. The system was installed at nine sites with different layouts, so I single-sourced the content and kept site-specific sections separate."

**Transition:** "I also write for the teams who sell the product."

### 5. Sales enablement samples (1 minute)

**Show:** the [Sales enablement samples](index.md) page. Then open the [Portfolio battle card](battle-card.md), scroll to **Competitive alternatives**, and click **Download the one-page PDF**.

**Say:** "At ZAGENO, I built release enablement for Sales, Professional Services, Support, and Marketing, including product demos and pre-release briefs. To show how I approach it, I treated this portfolio as the product. The personas describe the people who review it, this demo follows a script built from them, and the battle card puts both on one page that a rep can keep open during a call."

### 6. Websites and repositories (30 seconds)

**Show:** [Websites and repos](../websites-and-repos.md), scrolled to the screenshot of ctcatshelters.org.

**Say:** "Outside work, I built ctcatshelters.org for a volunteer cat shelter program, with the same pipeline. It shows I can scope a project, design for the people using it, and keep it running."

### 7. Close on the CV (2 minutes)

**Show:** the [CV](/cv), then [Recommendations](/cv/recommendations).

**Say:** "My CV covers the rest, including the GenAI documentation roadmap I ran at Arkestro, the documentation KPIs I set from support and observability data, and the release enablement I built for sales and support teams at ZAGENO. Here are some recommendations from coworkers across those teams."

**Ask for the next step:** "Based on what you've seen, what would be most useful as a next step? I'm happy to go deeper on any of these samples or talk with the hiring manager or team."

## Tailor the demo to the audience

Keep the same order, but change where you spend time. For each persona's goals and objections, see [Portfolio user personas](user-personas.md).

| Audience | Spend more time on | Shorten or skip | Closing question |
| --- | --- | --- | --- |
| HR recruiter | Home page, CV, and recommendations | The Actions tab and the live API request | "Which requirements should I speak to in more detail for the hiring manager?" |
| Hiring manager | Pipeline, the case study, and the KPI work on the CV | Websites and repositories | "What would you need to see from someone in their first 90 days?" |
| Engineer | The Actions tab, a pull request, and the live API request | Sales enablement samples | "How do your engineers and writers work together on docs today?" |
| UX designer | User guides, the errors reference, and the accessibility check | The Actions tab | "Where do product text and help content get out of sync for your team?" |
| Sales leader | Sales enablement samples, the battle card, and the ZAGENO enablement work on the CV | The live API request | "What does your team need from documentation at each release?" |

## Discovery questions

Ask one or two of these early in the demo. The answers tell you which samples matter most.

- What prompted you to open this role now?
- What does a great first six months look like for this person?
- Who are the main readers of your documentation: developers, administrators, end users, or internal teams?
- How do you write, review, and publish docs today? What tools do you use?
- Where do customers or your support team struggle most with the current docs?
- How does your team use AI tools in documentation today?

## Answer common questions

| They ask | Answer | Show |
| --- | --- | --- |
| "Did AI write this?" | "Claude Code wrote the code and first drafts. I planned the work, made the documentation decisions, reviewed every change, and tested it before merging. The checks catch routine errors so my review can focus on accuracy." | The [case study](../api-docs/cat-shelter-api/index.md), **How I used Claude Code** |
| "Is the cat shelter API real?" | "It's a sandbox, so it's safe to call, but it's live and deployed automatically. That lets readers send real requests and get the same results as the examples." | A live request in the reference |
| "We don't use docs-as-code." | "The pipeline is one way to get consistent reviews and safe publishing. At Arkestro and Shoptech, I worked in MadCap Flare, Confluence, and Intercom, and I bring the same review discipline to any tool." | The [CV](/cv) |
| "Have you worked in a regulated industry?" | "Yes, in ISO 13485, ISO 9001, and 21 CFR environments for medical devices and pharma, including the Propel manuals." | [User guides and posters](../printed-documentation.mdx) |
| "Some sections look empty." | "The site is a working project. I add content regularly, and the notice on the home page shows when it was last updated." | The home page notice |

## Follow up after the demo

Send a follow-up email within 24 hours. Link only to the samples that answer the viewer's questions, so they can share the email with others on the panel.

> **Subject:** Portfolio links from today's conversation
>
> Hi [name],
>
> Thank you for your time today. Here are the samples we talked about:
>
> - [Sample 1 and one sentence about why it's relevant to their team]
> - [Sample 2 and one sentence about why it's relevant to their team]
>
> My CV is attached, and the full portfolio is at barbaramorach.me.
>
> [Answer to any open question from the call, or the next step you agreed on.]
>
> Best regards,
> Barbara
