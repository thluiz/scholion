---
title: "Harness Engineering: The Complete Guide to Building AI Agents That Don't Fall Apart"
date: '2026-12-21T16:19:29+00:00'
category: webclip
summary: 'Many agent failures come from an incomplete environment, not weak reasoning. The author lays out a harness (contract, context, tools, state, policy, verification, recovery) that makes agent work reliable.'
tags: ["ai-agents", "harness-engineering", "agent-reliability", "context-engineering"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Harness Engineering: The Complete Guide to Building AI Agents That Don't Fall Apart"
    url: "https://x.com/LunarResearcher/status/2096570562625655088"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/x-com--harness-engineering-guide-to-reliable-ai-agents.md"
    kind: repo
---

Lunar (@LunarResearcher) argues that people try to improve AI agents at the wrong layer: they rewrite prompts, switch models or add tools, when many failures come from the environment around the model. The agent did not know which files mattered, lost earlier decisions, claimed success without running checks, or had permissions it should not have had. That surrounding system is the harness, and the post defines harness engineering as building the environment that turns model intelligence into reliable work. A prompt changes one attempt, while a harness changes every attempt.

The guide walks through 19 sections covering the task contract, progressive context, a tool gateway, separation of reasoning, execution and history, durable state, evidence-based completion, adversarial verification, policy outside the model, failure-class recovery, traces, change receipts and metrics. It also warns that harnesses decay as models improve and recommends building the smallest layer that fixes an observed failure.

## Reading notes

- The model is the reasoning engine, and the harness covers everything that makes reasoning operational: task understanding, context, tools, state, permissions, inspection of results, recovery and proof of completion. The goal is to contain model uncertainty inside a system that can observe, verify and recover, not to remove it.
- A task contract turns vague intent into five answers: required outcome, scope, what must not change, evidence of completion, and which actions need human approval. Without it the agent optimizes for plausible activity; with it, for verified completion.
- Context should be a small project map that expands by progressive disclosure (map, subsystem, exact files, local instructions). Dumping the whole repository and history is context flooding; the aim is maximum signal per token.
- Tools should sit behind a gateway where each has preconditions, success evidence, failure behavior and a risk class. The harness can hide irrelevant tools, validate arguments, restrict paths, add timeouts, make retries idempotent and return evidence rather than a bare "success". The model proposes an action and the gateway decides if it can run.
- Brain, hands and history should be separate: the model plans, a controlled environment executes tools, and a durable log keeps facts, decisions and run state. This makes long-running agents easier to resume, inspect and repair, and lets one part be replaced alone.
- Conversation history is an event stream, not memory. Durable state should hold facts, decisions with reasons, progress and lessons, with raw history kept for audit and compiled state used for execution.
- An agent saying "done" is just another output. Completion should rest on observable changes, with cheap deterministic checks first (syntax, types, focused tests, integration tests) and a model used only for ambiguity.
- Verification should try to disprove the result. The verifier has a rejection rubric, access to the artifact and the contract, independent tools or fresh context, and permission to reject without repairing. Asking the same agent to double-check tends to keep the assumptions that caused the error.
- Rules that must always hold (no publishing without approval, no leaked secrets, no writes outside the workspace, spend caps) belong in policy outside the reasoning loop. Actions are tiered from automatic for low risk to hard gates or prohibition for irreversible ones.
- Recovery should classify the failure (timeout, invalid arguments, missing context, failed test, denied permission, contradictory requirements, repeated unchanged failure) and pick the matching response. A retry must change a relevant condition, and every loop needs budgets for attempts, time, spend and destructive scope.
- Important rules should move down an instruction ladder from explanation to checklist, template, automated check and enforced policy. The prompt explains judgment while the harness enforces invariants.
- Traces should record state transitions, context sources, tool inputs and outputs, verification results, retry reasons, approvals, cost and latency, so a failed run can restart from a trustworthy checkpoint.
- A change receipt at the end of a run lists the objective, what changed, what was verified, what was not, decisions, risks and approvals needed. It summarizes what the system can prove and gives the next session a reliable starting point.
- Each failure should upgrade the harness through a new sensor, rule, map, test or tool contract, so fixes persist across future runs.
- Harness components can become friction once models improve, so each router, evaluator, memory layer and retry rule should be checked for the failure it still prevents and its cost. The post's motto is to build to delete.
- The minimum viable harness has six levels: bounded task, legible environment, controlled actions, durable execution, evidence, and recovery with learning. Complexity should be added only in response to observed failure.
- The reusable spec has eight fields: contract, context, tools, state, policy, verification, recovery and observability. If they are undefined, the agent is improvising rather than autonomous.
- The proposed metric is accepted outputs divided by human review minutes plus run cost, alongside first-pass acceptance, recovery rate after tool failure, repeated failure rate, interventions per task, unsupported completion claims and harness overhead.
- A plain prompt suffices when the task is short, easy to inspect, cheap to fail, free of external effects and supervised. A harness pays off when work spans tools or sessions, the environment changes, actions have consequences, completion is hard to judge or human review is the bottleneck.
