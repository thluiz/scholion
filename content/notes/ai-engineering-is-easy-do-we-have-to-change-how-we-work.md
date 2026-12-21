---
title: "AI Engineering Is Easy. Do We Really Have to Change How We Work?"
date: '2026-12-21T19:11:47+00:00'
category: webclip
summary: 'Part 3 of a series arguing that a new AI capability does not oblige teams to rework their processes. Change should follow a concrete problem or outcome, not the mere fact that something is now possible.'
tags: ["ai-engineering", "software-workflow", "developer-experience"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "AI Engineering Is Easy. Do We Really Have to Change How We Work?"
    url: "https://dev.to/ujja/ai-engineering-is-easy-do-we-really-have-to-change-how-we-work-31n7"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/dev-to--ai-engineering-is-easy-do-we-have-to-change-how-we-work.md"
    kind: repo
---

The author steps back from the earlier parts of the series to ask whether teams must change how they work every time AI gains a new capability. A better tool can make an existing process more efficient without proving that process wrong, yet the discussion often jumps from "this is possible now" to "we must work differently now". The article holds that change should come from a reason a team has found, and that AI opens possibilities without saying which ones are worth pursuing.

The text also warns against redesigning workflows around speculative futures, and argues that the best way to do a task depends on the task, not on whether a tool can do it. The author admits to missing a time when AI was only a topic of conversation, and closes by saying AI should serve engineers, who remain free to keep what already works. This connects to the point in [[ai-agents-speed-bottleneck-human-sync|Agents are here to stay, how can companies really go faster ?]] that friction in a process is a legitimate reason for change once implementation speeds up. It also echoes the idea in [[chasing-the-karpathy-peak-slop-cliff|Chasing the Karpathy Peak (and Falling Off Slop Cliff)]] that more agents and generated code are not outcomes in themselves.

## Reading notes

- Pressure to adopt AI is strong because capabilities improve fast, and doing things the old way can start to look irresponsible.
- A better tool can improve an existing process without making it fundamentally wrong, and a new capability does not make earlier decisions obsolete.
- If a team adopts a coding agent and finds it useful, that does not automatically mean the engineering process needs redesign. The existing process may already handle the important things well.
- If faster implementation exposes friction in the current process, that is a good reason to change it. The author's rule is to change because a reason was found, not because the technology gave permission.
- Much of the AI engineering conversation is speculative, and speculation can turn into premature decisions: workflows built around unreliable agents, orchestration layers added before knowing what needs them, optimisation for a future model at the cost of today's work.
- Experimentation is fine. The problem is treating an experiment as a conclusion before seeing results. Not every promising capability has to become a permanent part of the workflow.
- Engineers do not have to justify doing things manually. Writing code yourself can be the quickest way to understand an unfamiliar system, can expose assumptions an agent would miss, and can beat explaining a very small task to an agent. Delegating is sometimes clearly better.
- Before changing anything, ask which outcome is being improved: delivery time, reliability, developer experience, exploring otherwise costly ideas, or maintenance capacity.
- Benefits may not show up as speed. Comparing three architectural approaches, maintaining a neglected test suite (a payoff months later), or letting a small team take on work that needed more people are examples given.
- A workflow that adds complexity without improving a meaningful outcome deserves the question of why it is kept. More agents, more generated code and more automated steps are visible activity, not progress.
- The author says they sometimes miss 2019, when AI was something discussed and imagined and curiosity did not come with a fear of falling behind. They do not want to go back and say they prefer having the tools.
- Keeping up with every new model, tool, workflow and prediction can become a job separate from the actual work. The author suggests asking what we want to preserve as things change, such as the craft and the satisfaction of solving a hard problem.
- Teams should not ignore AI, but can experiment without full transformation, adopt useful tools without rebuilding around them, and question established practices without assuming they are outdated.
- No single operating model fits every team. What suits a new product may be unnecessary or harmful for a team maintaining a mature system, so teams should let their own experience guide decisions.
- Some things will change significantly and others not at all. The closing position is that AI was built to serve people, and engineers should not spend more time adapting to the tools than benefiting from them.

## Related notes

- [AI Fatigue for Software Engineers: Why You're So Tired](/notes/ai-fatigue-for-software-engineers-why-youre-so-tired/)
- [After two years of vibecoding, I'm back to writing by hand](/notes/after-two-years-of-vibecoding-back-to-writing-by-hand/)
- [Bad ideas that aren't bad anymore](/notes/bad-ideas-that-arent-bad-anymore/)
