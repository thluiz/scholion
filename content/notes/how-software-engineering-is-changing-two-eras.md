---
title: "How software engineering is changing: a tale of two eras"
date: '2026-12-21T14:18:35+00:00'
category: webclip
summary: 'Winning essay by Neil Kakkar: moving from PostHog to an AI-native startup raised his PR output about 11x, removed reviews and PM handoffs, and brought new costs like thrashing and fatigue.'
tags: ["ai-coding-agents", "software-engineering", "developer-productivity", "engineering-culture"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "How software engineering is changing: a tale of two eras"
    url: "https://newsletter.pragmaticengineer.com/p/how-software-engineering-is-changing"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/newsletter-pragmaticengineer-com--how-software-engineering-is-changing-two-eras.md"
    kind: repo
---

This issue of The Pragmatic Engineer publishes the winner of its essay challenge, chosen from 125 submissions: a data-driven piece by London-based engineer Neil Kakkar. He compares his own output at Bloomberg, at PostHog (a fast pre-AI startup) and at Tano (an AI-native startup, where he was the first engineer), and reports shipping 11x more pull requests at Tano than at PostHog, which was itself 2.4x Bloomberg. He attributes the jump to AI agents combined with a culture that drops the constraints those agents would otherwise run into.

Kakkar describes the constraints that disappeared (cross-engineer communication overhead, human code review, dedicated product managers, slow migrations) and the ones that replaced them: context switching, lost shared context, pacing, thinner design effort and plan limits. His conclusion is that AI speeds work up, but benefits depend on the whole company adopting it and on a culture of experimentation. Gergely Orosz adds a closing note placing the result in industry context and highlighting the attention to burnout.

## Reading notes

- Kakkar's monthly merged PRs went from roughly 8 to 20 before to 200+ at Tano. He works on 3 to 5 things at once, and his agents run 1 to 2 hours per feature, ending in a PR with an HTML summary that Claude generates.
- He estimates that a time traveller bringing today's AI tools to a pre-AI PostHog would gain only 1 to 2x, because mandatory peer review becomes the bottleneck and the review queue grows.
- At Tano one person owns a feature end to end (design, frontend, backend). This avoids the coordination overhead he experienced when building PostHog surveys with two engineers and a designer.
- Human code review is optional once an engineer knows the codebase (he felt ready after three weeks; others take up to eight). An agent built on Claude Code GitHub Actions reviews every PR in CI, with a deeper on-demand agent for risky changes.
- Failures are accepted and fixed forward. An agent mishandled currency minor units by assuming 100 per unit, and a blocking Postgres migration on a large table stopped writes. Each failure mode is then added to the review agent's prompt, which now lists the largest tables and forbids blocking migrations on them.
- Revert rate at Tano is 6x lower than at PostHog, which he attributes to forward fixes and to better models. Median time to merge is under an hour.
- There are no product managers at Tano; engineers run a Monday roadmapping session with the CEO and CTO, who supply context such as churn risk. Work that took a month now often takes a week.
- PostHog's person-on-events migration took a year of hand-written changes. Two complex agent-architecture migrations at Tano took weeks, though one missed guardrail led to creators being paid twice. He treats speed as a conscious trade-off because architecture decisions have become reversible.
- Costs of the AI-native pace: mental exhaustion, thrashing from reacting to every new bug, and no time to read others' PRs. The PRs-reviewed-to-merged ratio is nearly zero, which loses shared context and worsens the bus factor. He proposes writing context into AGENTS.md files as a remedy.
- To pace himself he does the most important work earlier, leaves his laptop at the office so agents run overnight locally, and ends the day at 6pm. He says this guardrail eases the feeling of not living up to his potential with AI.
- He observes early-stage startups discounting design work, while AI-generated designs look alike. Tano ended up with a generic neo-brutalist look and is now working on its brand.
- Tano gives each person one 20x Claude Max plan, with no unlimited budget. API rates would cost him over $8,000 a month. Hitting limits forces prioritisation, though he would like to test more autonomous agents that monitor logs and open PRs.
- His closing claims: AI is a speed multiplier but not sufficient alone, experimentation in ways of working pays off, and technologies and processes will crack under the load. He cites Anthropic, which automated code review, then hit CI limits and redesigned source control.
- In his closing note, Gergely Orosz says industry PR output has roughly doubled since January, and that speed means little without product-market fit, revenue and healthy unit economics. He also welcomes Kakkar's attention to AI-driven overwork, linking it to the "Dracula effect" discussed with Steve Yegge.
