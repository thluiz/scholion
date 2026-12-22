---
title: "We are entering the software singularity"
date: '2026-12-22T11:54:28+00:00'
category: webclip
summary: 'Boris Cherny argues that falling friction in building software, now through prompting, is making software faster to build than to plan, which he calls the software singularity.'
tags: ["software-engineering", "ai-coding", "abstraction", "singularity"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "We are entering the software singularity"
    url: "https://borischerny.com/ai/2026/12/21/software-singularity.html"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/borischerny-com--we-are-entering-the-software-singularity.md"
    kind: repo
---

Boris Cherny, who started the Claude Code team, frames the history of programming as a steady drop in friction, meaning the overhead between what a person wants and a machine doing it. He identifies three eras: machine code and assembly (1948–1957), high level languages (1957–2024), and prompting AI (2024–present). Each transition cut friction by about an order of magnitude and widened the set of people who could build software.

He reports that at Anthropic nearly all code is now written by Claude, that small teams build very complex software, and that projects once measured in years now take months. Long-term roadmaps have stopped working, and the scarce resource has become articulating what to build. He names the point where software is faster to build than to plan the "software singularity", a narrower idea than the classic one, since it does not require machines smarter than humans. The same dynamic is what he suggests could be early evidence of a general singularity. His comparison with earlier abstraction shifts echoes [[llms-bring-new-nature-of-abstraction|LLMs bring new nature of abstraction]], and his point that articulation now matters more than coding connects with [[code-is-cheap-show-me-the-talk|Code is cheap. Show me the talk.]]. The singularity he describes is distinct from the one in [[staring-into-the-singularity-yudkowsky|Staring into the Singularity 1.2.5]].

## Reading notes

- Programming moved from machine code to high level languages to prompting, and the author measures this as falling friction, a proxy for what economists would call transaction cost.
- High level languages cut friction by an order of magnitude relative to assembly, requiring less keystrokes, education and expertise. That raised demand for programmers and spread software into transport, finance, health care, commerce and entertainment, though most problems solvable with software were still left unsolved because of cost.
- LLMs cut friction by another order of magnitude. The task length a model can finish on its own, in skilled human time, went from about fifty minutes in March 2025 to roughly thirty to forty hours, and the field has moved on to agents managing agents.
- Claude wrote a low single-digit share of merged code at Anthropic when Claude Code launched in February 2025, more than 80% fifteen months later, and nearly 100% now. The author says he has not written a line by hand in over a year. Google's share of AI-written new code tripled to three-quarters in about a year and a half, and other companies report similar trends.
- One Anthropic product engineer now produces what 10 to 100 engineers once did, and the rate of increase is itself accelerating. The author states this concerns product development, not model research. Shipped defects have decreased while code volume grew.
- Progress was uneven. A bug the author shipped in March made Claude forgetful for two weeks and passed every human and automated check. Opus 4.6 still missed it on replay and Opus 4.7 caught it. He treats each failure as a test case to automate away, as in [[how-the-claude-code-team-does-code-review|How the Claude Code team does code review]].
- The speed-up comes from removing bottlenecks across design, coding, permission prompts, code review, merging and security review. Because infrastructure is itself code, the model is double-leveraged, and a culture of individual ownership with little red tape also contributes.
- One or two engineers now own products that once needed dozens or hundreds, and very small teams are building programming languages, browsers and operating systems. In a growing number of domains, the team must keep finding harder problems to give the model.
- Work that took hundreds of engineers several years now takes a handful a few months. Exceptions remain, mostly from coordination with non-engineering functions, other teams or internal processes, and from the human effort still needed to steer the model toward coherent systems. The author expects better models to ease the latter. The coordination limit is also discussed in [[ai-agents-speed-bottleneck-human-sync|Agents are here to stay, how can companies really go faster ?]].
- The Claude Code team's first six-month roadmap took 4–6 months, the next 2–3 months, then one month, and the team gave up on long-term roadmaps. It now sets a goal, agrees on an approach, and lets individuals and sub-teams decide how to get there.
- The author finds that most of the work is now articulating the product problem, the high level system design and the process for verifying assumptions, after which execution goes to Claude.
- He compares the present to earlier eras that could not imagine Chromium or Grand Theft Auto, and notes that English, Japanese or Spanish now serve as the highest level language. He asks what will sound impossible a decade from now.
- He defines the software singularity as the point at which software becomes faster to build than to plan. It is narrower than the singularity of Good, Vinge, Kurzweil and Hanson, requires no machines smarter than humans, and may be the first evidence of a general singularity.
