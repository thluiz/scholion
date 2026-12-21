---
title: "Why Is 1M Tokens the New Ceiling?"
date: '2026-12-21T14:07:53+00:00'
category: webclip
summary: 'Flagship context windows have stalled near 1M tokens because of KV-cache memory, attention compute, quality loss and price; the author expects better context use, not bigger windows.'
tags: ["context-window", "llm-agents", "open-weight-models", "context-engineering"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Why Is 1M Tokens the New Ceiling?"
    url: "https://wsvincent.com/why-is-1m-tokens-the-new-ceiling/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/wsvincent-com--why-is-1m-tokens-the-new-ceiling.md"
    kind: repo
---

The post notes that context windows grew roughly 2,000x between 2018 and 2024, from GPT-1's 512 tokens to Gemini 1.5 Pro's 1M and later 2M. Since then, flagship models from Anthropic, Google, DeepSeek and OpenAI have settled around 1M. Meta's open-weight Llama 4 Scout is the outlier, advertised at 10M.

The author explains why agents want large windows and what a 1B-token window would change. He then argues that memory, compute, quality and price keep 1M as a practical compromise for providers, while open-weight specialists may go further on long context at the cost of generality. His conclusion is that context engineering will matter more than context size for now.

## Reading notes

- Agents work in a loop of reading files, running commands and editing code, so everything they see accumulates in the window. A single long `pytest` traceback can cost a few thousand tokens, and a medium Django app can cost hundreds of thousands.
- When the window fills, a harness can truncate the oldest turns (often where the original instructions sit), compact by having the model summarize its history (losing details), or retrieve with RAG from notes and files kept outside the window.
- In a thought experiment with 1B tokens, an agent could load whole company repos and years of tickets, run for weeks without compacting, and upgrade 200 services in one task. Fine-tuning and RAG would shrink in importance, and an agent could hold roughly 1,000 hours of screen recordings at Gemini's high-resolution rate.
- The author says enterprise search would turn into context management, because the hard parts are connecting systems, keeping data current and controlling who sees what. Privacy and security risks grow, forgetting would have to be built deliberately, and moving context between providers is unsolved.
- Memory: the KV cache grows with every token kept in context and sits in scarce GPU memory. For a Llama 3 70B-style model, a 16-bit cache at 1M tokens takes about 328 GB.
- Compute: with full attention, going from 128K to 1M tokens means about 8x the text and roughly 64x the attention work when the prompt is first read. A 10M prompt would need about 10x the cache memory and 100x the attention work of a 1M prompt.
- Quality: Chroma's Context Rot report tested 18 models and found performance became less reliable as inputs grew, even on simple retrieval tasks.
- Price: an agent resending a 500K-token history 20 times sends 10M input tokens. Prompt caching reduces the cost of repeated tokens. In March 2026 Anthropic extended standard pricing across the full 1M window for Sonnet 4.6 and Opus 4.6.
- Frontier labs must serve one model to everyone on a shared GPU fleet, so the context limit is a fleet-wide tradeoff. Open-weight developers can publish a limit and leave serving costs to the host: Meta trained Llama 4 Scout at 256K and lists 10M, while Vercel's AI Gateway lists it at 131,072 tokens.
- A specialist open model, such as one a law firm fine-tunes for long-document recall, can trade general skills for long context. Harvey is already post-training open-weight models for legal agents.
- Closed models still lead some long-context tests: Gemini 3.7 Flash scored about 78% at 512K and 64% at 1M on Context Arena's eight-needle MRCR v2.
- The author expects better use of existing context rather than bigger windows soon, and recommends measuring your own tasks.
