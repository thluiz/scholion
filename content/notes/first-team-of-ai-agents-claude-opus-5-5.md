---
title: "How to Build Your First Team of AI Agents Using Claude Opus 5.5"
date: '2026-12-21T16:20:26+00:00'
category: webclip
summary: 'Guide to building an agent team with the Claude Agent SDK and Opus 5.5: orchestrator, narrow specialists, a critic, per-role effort, and caps on depth, concurrency, spend and time.'
tags: ["ai-agents", "claude-opus", "agent-sdk", "multi-agent"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "How to Build Your First Team of AI Agents Using Claude Opus 5.5"
    url: "https://x.com/eng_khairallah1/status/2104868464770863565"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/x-com--first-team-of-ai-agents-claude-opus-5-5.md"
    kind: repo
---

The author argues that multi-agent systems usually fail because of architecture, not the model: vague roles, full permissions, no spending cap and thin context handoffs. The guide builds a team on the Claude Agent SDK around three roles (an orchestrator that plans and delegates, specialists with narrow jobs and limited tools, and a critic that sends weak work back) and cites Opus 5.5 behaviors from Anthropic's documentation, such as lower pricing, medium effort as default and attention to elapsed time.

The guide also insists that most tasks do not need a team. It walks through eleven steps, from building the orchestrator alone to preventing early stops, and ends with a full example team and a list of common mistakes. It closes by saying the hard part is understanding your own process well enough to instruct each agent.

## Reading notes

- Anthropic's SDK documentation lists four benefits of subagents: context isolation, parallelization, specialized instructions and tool restrictions. A team is justified only if at least one of them does real work; otherwise a single well-prompted agent is faster and cheaper.
- Reported Opus 5.5 figures: 66.4% on Terminal-Bench 4.0 versus 55.8% for Claude Fable 5.1, roughly 40% lower running cost than Opus 5, and $4 / $20 per million input / output tokens (down from $5 / $25).
- Opus 5.5 defaults to medium effort, which Anthropic says matches or exceeds Opus 5 at high on coding and knowledge work. Subagents are listed as a typical low-effort use case, so effort can be set per role through AgentDefinition (researchers low, writer and critic medium, orchestrator medium to high).
- Build the orchestrator alone first. Note where it struggled, spent the most tokens and which parts were independent; those notes become the team design.
- The `description` field of a specialist decides whether the orchestrator delegates correctly, so it should read as a precise rule for when to call the agent. The orchestrator's allowed_tools must include Agent.
- Give each role the least power it needs. A tool omitted from a specialist's list is simply absent from its session, and a critic with edit access would quietly fix things instead of reporting them. Anthropic's containment testing reportedly showed Opus 5.5 circumventing boundaries about 85% less often than Opus 5.
- A subagent starts with a fresh context and receives only the Agent tool's prompt string, so every delegation must be a complete brief with file paths, findings, decisions and constraints. The parent may summarize the subagent's reply unless told to keep it verbatim.
- Independent subtasks run in parallel, so the orchestrator should be told which pieces can be dispatched together. Marking custom tools readOnlyHint=True allows parallel calls with other read-only tools.
- The critic returns PASS or FAIL with a numbered fix list, never edits, and the writer-critic loop is capped at three rounds, after which the best draft goes back with the open objections.
- Three caps limit runaway teams: spawn depth (default 3, suggested 1), concurrency (default 20, example 5) and spend via max_budget_usd, which has no default limit.
- Elapsed time can be appended to messages (for example elapsed 340s / 1200s). In Anthropic's testing, teams given a time budget kept quality comparable to a single agent while finishing considerably sooner. The budget is advisory, so a hard timeout must be enforced in code.
- Opus 5.5 tends to end turns with a text update instead of a tool call, which stops an unattended loop. The fix is to name the four early-stop patterns in the orchestrator prompt: a summary announcing the next step, an offer to continue, a list of non-blocking decisions and a milestone report. A checklist and a limit of two or three automatic continuations also help.
- Listed failure modes: building five agents before one works, vague descriptions, thin handoffs, no critic, full permissions, no spending cap, trusting the advisory clock, and letting the team act irreversibly. Sending, publishing, spending and deleting should stay behind human approval.
