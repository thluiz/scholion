---
title: "Every company is the same loop"
date: '2026-12-21T14:11:30+00:00'
category: webclip
summary: 'With AI agents doing the work, what a company holds onto is verified memory and the judgment it has learned to trust. The page describes a memory and context-compiler system and its political dilemmas.'
tags: ["ai-agents", "company-memory", "organizational-knowledge"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Every company is the same loop"
    url: "https://udara.io/company-loop/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/udara-io--every-company-is-the-same-loop.md"
    kind: repo
---

The page opens with Coase's question of why companies exist and answers that they form where doing work internally costs less than buying it. AI makes much of the work cheap, so what a company holds onto shifts to what it cannot buy back: what it has learned and whose judgment it trusts. The author, who spent years on the problem of people not knowing what the rest of the company knows, argues that making things got cheap while understanding them did not.

He describes a system he is building for his own companies with three parts: a token factory that turns compute into work, a memory that records traces of that work and checks them against outcomes, and a context compiler that assembles the smallest reliable working world for a given person or agent and job. A running supplier example shows the stakes. The central claim is that once agents do most of the work, deciding what the company remembers becomes its most important job, and that the hardest part is political, since many organizations depend on unspoken rules and room for unapproved bets.

## Reading notes

- Coase's answer to why firms exist is that outside work carries hidden costs (finding people, agreeing terms, checking results). AI lowers the cost of the work itself, so firms are defined more by what they cannot buy back: learning and trusted judgment.
- The author says AI is turning each employee into a team of one whose decisions the rest of the company does not see. Making things became cheap, but understanding them did not.
- The system has three layers. A token factory turns compute, models, and energy into code, research, replies, designs, and tool calls. Memory stores traces of that work, checks them against real outcomes, and tracks provenance, last verification, readers, and dissenters. A context compiler builds the smallest reliable working world for a specific job.
- Tokens are described as labor you buy, and memory as what you grow.
- In the supplier example, finance marks a supplier unreliable, the buyer knows a port closure was the real cause, and procurement keeps the supplier approved. Whether an agent can place a new order is framed as a judgment about what is true, current, and authorized, not a retrieval problem.
- Treating this as data engineering (larger context windows, better retrieval, cleaner summaries) misses the difficulty. Raw company data is too large, stale, and contradictory, and summaries drop the edge cases that matter when something breaks.
- A good working world is the smallest slice that is true, current, and authorized enough to act on. This means omitting most of what the company knows, because too much truth can bias or freeze a decision.
- Context should be chosen by what the job must do rather than what it is about. Searching "supplier" returns every note, while asking what placing an order during a dispute requires returns the approval rule and the open dispute.
- When the buyer calls the port and orders without sign-off, the company must decide what to learn. Saving "supplier is reliable" would lead the next agent to skip the call that made the bet a good one.
- A wrong decision ruins one job, but a wrong fact in shared memory ruins every later job. Management shifts from coordinating people toward maintaining what the company believes, and the org chart becomes a set of permissions on memory.
- Many organizations function because half their rules stay unspoken. Ambiguity lets teams with different goals cooperate, informal vetoes let senior people stop bad ideas quietly, and culture is partly the disagreements a company agreed not to settle. Outsized wins often come from bets nobody approved but nobody stopped.
- Agents can probably learn to read that silence too. The open question is how much room to give them and how far trust extends, which is political. Forcing everything to be written down risks a company that never takes a risk it cannot justify in advance.
- Each job should leave a case behind: the working world it was given, what happened, and where a human stepped in. In the supplier case, the stored record is an order placed during a dispute after a check with the port, and the next late delivery leads the agent to call the port and then bring the order to the buyer.
- Good procedures begin as someone's bet. Agents handle routine well, but bets still need a person who puts their name on them. Memory must keep the reason for a check, not only the check, because once the port runs on time the check becomes ritual and only the reason signals when to stop. It also reveals whose hunches deserve backing.
- The author sees the hard part as helping a company understand itself again when most work happens where nobody can see. The winners will remember why they made their bets and still leave room for those they cannot yet explain.
