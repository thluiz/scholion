---
title: "How I'd Learn Agentic AI in 2027 if I Had to Start Over"
date: '2026-12-21T14:21:03+00:00'
category: webclip
summary: 'A six-month plan for learning agentic AI at 10 to 15 hours a week, from LLM basics to evals and deployment, with one portfolio project per month to show employers.'
tags: ["agentic-ai", "learning-roadmap", "ai-careers", "llm-agents"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "How I’d Learn Agentic AI in 2027 if I had to start over"
    url: "https://danicasimic.substack.com/p/how-id-learn-agentic-ai-in-2027-if"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/danicasimic-substack-com--how-id-learn-agentic-ai-in-2027-if-starting-over.md"
    kind: repo
---

Danica Simic lays out a six-month plan for learning agentic AI, aimed at data analysts, backend developers, data scientists and software engineers who can spend about 10 to 15 hours a week. She argues that job posts now expect people who can build agents that run reliably in production, and that the highest pay goes to those who can show working systems rather than course certificates. She cites US total compensation of $200K to $500K for mid-level to senior roles, with European salaries usually 30 to 50% lower.

Each month covers one layer and ends with a project for the portfolio: LLM foundations, tool use, the agent loop, knowledge and memory, multi-agent systems, and finally evals, observability, safety and deployment. The last section explains how to turn the six projects into interviews, by leading with the best project, showing eval results and writing in public.

## Reading notes

- Prerequisites: Python basics, calling REST APIs, the command line, Git and GitHub, basic SQL, light math intuition (vectors, similarity, probability) and a small budget or free tiers. The self-check is writing a script that calls a public API and saves the JSON results to a CSV.
- Month 1, LLM foundations: transformers and attention, tokens, embeddings, context windows, training from pretraining to RLHF, reasoning models, open versus closed models and the effect of temperature. The project sends one question to an open and a closed model at three temperatures and compares answers, cost and speed.
- Month 2, tool use: system prompts, structured outputs, function calling, clear tool descriptions, error handling and tracking token cost from day one. The project is an assistant with two or three tools that logs every call, error and conversation cost.
- Month 3, the agent loop: plan, act, observe and repeat. She recommends writing the loop in plain Python before using any framework, then learning ReAct and MCP, and studying Claude Code to see how a strong agent plans. The project is an agent that completes a multi-step task on its own, first built without a framework.
- Month 4, knowledge and memory: embeddings, vector databases, RAG, better chunking, hybrid search, reranking, context engineering, short-term and long-term memory, and techniques for long tasks such as summarizing old steps. The project turns a RAG pipeline into an agent that decides when to search and searches again if results are weak.
- Month 5, multi-agent systems: the key skill is knowing when not to use several agents, since more agents add cost, delay and failure points. Topics are orchestrator and worker patterns, handoffs, one framework such as LangGraph, human approval for risky actions, and A2A, which connects agents to each other while MCP connects an agent to its tools. The project is a multi-agent system with distinct roles plus a note justifying that choice.
- Month 6, production: evals, tracing and observability, defenses against prompt injection, guardrails and permissions, cost reduction through caching and routing, and deployment behind a simple web app or API. She says this month separates a $120K profile from a $250K one. The project adds evals, tracing and guardrails to the best earlier agent and publishes before-and-after eval results.
- Career advice: lead with the best project rather than a course list, show evals (cited from a hiring guide as the hardest skill to fake), write one public post per month, combine agents with existing domain knowledge, and practice explaining design choices such as one agent versus three.
- The author runs Aurora Data Strategies and promotes her own courses and guides at the end of the post.
