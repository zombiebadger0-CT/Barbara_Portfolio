---
title: Portfolio user personas
description: Five audiences who review a technical writer's portfolio, with their goals, pain points, triggers, objections, and the pages that answer them.
sidebar_position: 1
---

# Portfolio user personas

A portfolio is reviewed by several people during one hiring process, and each of them is looking for something different. These personas describe the five most common reviewers, so the [demo script](demo-script.md) and the site itself can answer each person's real question quickly.

Each persona covers:

- **Goals:** what the person needs to get out of the review.
- **Pain points:** what makes hiring a technical writer hard for them.
- **Triggers:** the events that make them start looking, and the signals that make them move a candidate forward.
- **Objections:** the doubts they're likely to raise, with a response.
- **Show them:** the pages on this site that answer their question.

## At a glance

| Persona | Their question | Time they spend | Lead with |
| --- | --- | --- | --- |
| HR recruiter | Does this candidate match the job description? | 1 to 3 minutes | [CV](/cv) and the home page |
| Hiring manager | Can this person own documentation without hand-holding? | 10 to 20 minutes | [Docs-as-code pipeline](../docs-as-code-pipeline.md) and [CV](/cv) |
| Engineer | Can I trust this person with my product and my repository? | 5 to 15 minutes | [Cat shelter API](../api-docs/cat-shelter-api/index.md) and the [GitHub repository](https://github.com/zombiebadger0-CT/Barbara_Portfolio) |
| UX designer | Does this person think about users and words the way I do? | 5 to 10 minutes | [User guides and posters](../printed-documentation.mdx) |
| Sales leader | Can this person help my team sell and keep customers? | 3 to 5 minutes | [Marketing collateral](../marketing-collateral.mdx) and this section |

## HR recruiter

**Who they are:** an in-house or agency recruiter who screens candidates against a job description. They usually aren't technical writers themselves and often review dozens of candidates for one role.

**Goals:**

- Confirm that the candidate matches the must-have requirements in the job description.
- Find proof quickly, in words that match the job description.
- Send the hiring manager candidates who make the recruiter look good.

**Pain points:**

- Portfolios that are hard to scan, hidden behind sign-ins, or full of broken links.
- Writing samples with no context, so they can't tell what the candidate did.
- Job titles that vary between companies, such as "technical writer," "content designer," and "enablement manager."
- Not enough technical background to judge tools such as docs-as-code, OpenAPI, or MadCap Flare.

**Triggers:**

- A new requisition opens, or the hiring manager rejects the first round of candidates.
- A keyword match on a resume or LinkedIn profile: for example, "API documentation," "Claude Code," or "regulated."
- A portfolio link that opens to a clean, professional site with a clear headline.

**Objections and responses:**

| They might think | Response |
| --- | --- |
| "I can't tell how senior this person is." | The home page headline and the CV summary state the level: senior technical writer and product enablement manager, with leadership of a GenAI roadmap at Arkestro. |
| "These tools aren't in our job description." | Each sample states the problem and the result in plain language, so the skills transfer even when the tools differ. |

**Show them:** the home page headline, the [CV](/cv) with its downloadable PDF, and [Recommendations](/cv/recommendations).

**Key message:** an experienced senior technical writer whose CV, samples, and recommendations are all in one place.

## Hiring manager

**Who they are:** a documentation manager, head of product, or engineering manager who owns the open role and makes the final decision. They might be the only writer on their team, or they might manage several.

**Goals:**

- Hire someone who can own a documentation set from start to finish, with little oversight.
- Find a writer who works well with Product, Engineering, Support, and Sales.
- Show their own leadership that documentation reduces cost, for example through fewer support tickets.

**Pain points:**

- A backlog of features shipped without documentation, and a team that's already stretched.
- Writers who produce clean prose but need engineers to explain every feature to them.
- No time to build processes for review, style, and publishing.
- Pressure to adopt AI tools, without a clear plan for using them safely.

**Triggers:**

- A product launch, a new API, or an audit that exposes documentation gaps.
- Rising support ticket volume or customer complaints about the docs.
- A writer leaves, or the team gets headcount for a new role.
- A candidate who shows results with numbers and explains their process, not only their output.

**Objections and responses:**

| They might think | Response |
| --- | --- |
| "Can this person work inside our process?" | The [pipeline](../docs-as-code-pipeline.md) uses branches, pull requests, required checks, and squash merges, the same workflow most engineering teams use. |
| "Is AI doing the work?" | I direct the work, review every change, and test it before it's merged. The [case study](../api-docs/cat-shelter-api/index.md) shows where Claude Code helped and where I made the decisions. |
| "Can they measure impact?" | At Arkestro, I set documentation KPIs from Datadog and Intercom data to improve self-service adoption and ticket deflection. |

**Show them:** the [docs-as-code pipeline](../docs-as-code-pipeline.md), the [CV](/cv), and the [Cat shelter API case study](../api-docs/cat-shelter-api/index.md).

**Key message:** a writer who builds the system around the docs, not only the docs themselves.

## Engineer

**Who they are:** a software engineer or engineering lead on the interview panel. They're often asked to judge whether a writer can work in their codebase and keep up with their releases.

**Goals:**

- Find a writer who can read code, run the product, and ask precise questions.
- Spend less time explaining features and reviewing inaccurate drafts.
- Keep API references accurate and in sync with the code.

**Pain points:**

- Being interrupted to explain features that are already in the code.
- API docs that drift out of date because they're maintained by hand.
- Writers who can't use Git, so docs changes happen outside the normal review process.
- Examples in docs that don't work when a customer copies them.

**Triggers:**

- A new API or SDK release, or an integration partner who needs documentation.
- Support escalations that reach engineering because the docs are missing or wrong.
- A candidate's public repository with clean commits, real pull requests, and working CI (continuous integration, which runs automated checks on every change).

**Objections and responses:**

| They might think | Response |
| --- | --- |
| "The cat shelter API is a toy." | It's deliberately small, but it's live, deployed automatically, and described in an OpenAPI file that generates the reference. Every example in the docs is real output. |
| "Did Claude Code write all of it?" | Yes, Claude Code wrote the code, and I planned it, reviewed each pull request, and tested it locally before merging. That's the same review workflow the engineer uses with a teammate. |

**Show them:** the [Cat shelter API reference](../api-docs/cat-shelter-api/overview.md) with a live request, the [GitHub repository](https://github.com/zombiebadger0-CT/Barbara_Portfolio), and its [pull request history](https://github.com/zombiebadger0-CT/Barbara_Portfolio/pulls?q=is%3Apr).

**Key message:** a writer who works in your repository, follows your review process, and keeps the docs tested.

## UX designer

**Who they are:** a product designer, UX writer, or content designer on the interview panel. They care about the words in the product as much as the words in the help center.

**Goals:**

- Find a partner who writes clear, consistent UI text: errors, tooltips, and empty states.
- Make sure the help content and the product use the same terms and the same voice.
- Work with someone who starts from user research, not from the feature list.

**Pain points:**

- Inconsistent terms between the product, the help center, and marketing.
- Error messages that say what went wrong but not what to do next.
- Documentation structured around the product's menus instead of the user's tasks.
- Accessibility treated as an afterthought.

**Triggers:**

- A redesign, a new design system, or a UI text audit.
- Usability testing that shows users getting stuck on wording.
- A candidate who explains who they wrote for and why they structured content the way they did.

**Objections and responses:**

| They might think | Response |
| --- | --- |
| "Technical writers don't do UI text." | At Arkestro, I inventoried nearly 800 in-app strings and set patterns for a UI style guide. The [cat shelter API errors](../api-docs/cat-shelter-api/errors.md) are written for both code and people. |
| "Is this person thinking about real users?" | For the [Propel user guides](../printed-documentation.mdx), I wrote separate manuals for operators and super users, and kept them in print because that's what people used on site. |

**Show them:** the [user guides and posters](../printed-documentation.mdx), the [marketing collateral](../marketing-collateral.mdx) drafts, and the accessibility check in the [pipeline](../docs-as-code-pipeline.md).

**Key message:** a writer who designs content around the user's task and checks it for accessibility.

## Sales leader

**Who they are:** a VP of sales, sales engineer, or revenue enablement lead. They join the panel when the role supports go-to-market work, such as release notes, demos, or customer-facing guides.

**Goals:**

- Give the sales team accurate, current material for every release.
- Shorten the time it takes new reps and sales engineers to demo the product well.
- Answer technical questions from prospects without pulling in engineering.

**Pain points:**

- Learning about new features after customers do.
- Slide decks and one-pagers that contradict the product docs.
- Too much detail in technical content, and no clear "why it matters" for the buyer.
- Long sales cycles because security, integration, or compliance questions take days to answer.

**Triggers:**

- A major release, a new market, or a new integration to sell.
- New sales hires who need onboarding material.
- Lost deals or long cycles traced back to unclear product information.
- A candidate who has written for revenue teams before and can show the result.

**Objections and responses:**

| They might think | Response |
| --- | --- |
| "Technical writers don't understand selling." | At ZAGENO, I built release enablement for Sales, Professional Services, Support, and Marketing, including product demos and pre-release briefs. These samples apply the same approach to this portfolio. |
| "Can they write for buyers, not only users?" | The [marketing collateral](../marketing-collateral.mdx) sample turns a product article into a flyer with a clear call to action. |

**Show them:** this [sales enablement section](index.md), the [marketing collateral](../marketing-collateral.mdx), and the release enablement work on the [CV](/cv).

**Key message:** a writer who turns each release into material that sales and support teams can use right away.
