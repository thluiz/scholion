---
title: "I used to orchestrate agents. Now I orchestrate orchestrators."
date: '2026-12-21T14:04:47+00:00'
category: webclip
summary: 'Bas Nijholt explains how he moved from thirty terminal panes to MindRoom, a chat room where each task is a thread and sections show which of up to forty parallel agent sessions need him.'
tags: ["ai-agents", "coding-agents", "developer-tools", "mindroom"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "I used to orchestrate agents. Now I orchestrate orchestrators. 🧵"
    url: "https://www.nijho.lt/post/orchestrating-orchestrators/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/nijho-lt--orchestrating-orchestrators-mindroom-threads.md"
    kind: repo
---

The author went from running agents in about thirty terminal panes to Codex's desktop app, then T3 Code, and finally to MindRoom, a chat room where every task is a thread with one parent agent. He says the native harnesses of Claude Code and Codex stopped looking necessary once his own tests showed they bought little, and that a minimal agent used far fewer tokens. Longer-running tasks and better models let him run fifteen sessions on a normal day and up to forty at a peak, so the problem became knowing which session needs him.

The room view went through six versions, ending in a Compact view with cards under four sections: Needs you, Working, Later and Done. The post also covers what he ported from T3 Code, how parent agents delegate to sub-agents on different models, how he now reviews code, and the limits of his own numbers.

## Reading notes

- Thirty terminal panes became unmanageable because they all look alike and the only way to see what one is doing is to open it. He tried cmux for a couple of months for better oversight.
- The Codex desktop app improved his productivity by showing what was running and what was done. T3 Code unified Claude Code, Codex and OpenCode in one web interface, but with more than twenty concurrent sessions it slowed down, opened long threads slowly and showed threads with background tasks as idle.
- He believed a model works better in its native harness. Over more than 4,000 short terminal runs, native tools made only one model clearly more efficient, while a minimal agent with one shell tool and a 12-line prompt used 58 to 76% fewer tokens than MindRoom's standard agent.
- Leaving native harnesses lets him mix Anthropic, OpenAI and Google models inside one thread, and each sub-agent runs in the same minimal mode.
- Tasks now run from an hour to more than a day on their own, helped by stronger models and his public skills (baspowers). The skills make the agent write a spec and plan, work test-first and cross-check ambiguity with another frontier model before asking him. In one test, agents wrote a failing test before a bug fix in 0 of 32 runs without his TDD skill and in 32 of 32 with it.
- He talks to one parent agent per thread. It holds his skills, memories and workflow, and delegates to minimal sub-agents, choosing models per job: Gemini 4 Neon for most code, Fable 5.2 only for very hard tasks or after two review rounds still find major issues, Haiku for simple lookups. Several other models review the full diff in parallel, and no model reviews its own code.
- His merged code volume rose from about 1.4 million lines in 848 pull requests (Nov 2024 to Oct 2025) to about 10 million lines in 5,148 pull requests in the following twelve months. He says lines of code do not measure quality and reads the chart as work in flight.
- In MindRoom a thread is the agent's context window, with its own git worktree and linked pull requests. He can start tasks by voice, with phone screen recordings, or from an Apple Watch app.
- The room view evolved from first messages to AI-generated titles, a resolve status, filters and sorting, one-card-per-thread Compact view, and finally sections. A thread with a background job counts as Working, which fixes the confusion he had in T3 Code.
- While an agent works, reasoning and tool calls are visible. When it finishes they fold behind one row, and the conclusion remains the model's own output rather than a summary by another model.
- From T3 Code he ported the sections, folded replies, an Effort column in the model picker and pull request cards with a diff side panel. He tailored the app, for example hiding test files by default and making the interface keyboard-first. The pull request panel and worktree support live in plugins.
- Agents can send interactive HTML canvases into a thread so he can choose between variants and send the choice back.
- He rejects rigid agent harnesses as anti-Bitter Lesson, yet gets a software-factory flow anyway: an error-notifier plugin reports errors to a room, an agent triages them and has a pull request ready.
- He lists caveats: forty sessions is a peak, he built the tool he praises, the biggest jump in volume coincided with new model releases, and usage costs $50,000 to $100,000 a month, which he does not pay himself.
- He no longer reads code line by line. He judges the source diff size, asks the agent targeted questions about trade-offs and then merges or tells the agent to merge. He expects this workflow to look different in a few months.
