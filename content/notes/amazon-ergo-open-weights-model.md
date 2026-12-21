---
title: "Introducing Amazon Ergo: A fast, cost-effective open-weights model"
date: '2026-12-21T16:22:03+00:00'
category: webclip
summary: 'Amazon presents Ergo, an open-weights agentic reasoning model (1.1T parameters, 55B active) aimed at enterprise agents and coding, with strong benchmark results, high speed on Trainium3 and low per-token pricing.'
tags: ["open-weights", "amazon-ergo", "agentic-models", "llm-benchmarks"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "Introducing Amazon Ergo: A fast, cost-effective open-weights model"
    url: "https://www.aboutamazon.com/amazon-ergo"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/aboutamazon-com--amazon-ergo-open-weights-model.md"
    kind: repo
---

Amazon introduces Ergo, an agentic reasoning model built for enterprise agent and software development work and released as fully open weights. Amazon says it is one of the fastest and cheapest models available, ranking first among U.S. open-weights models on all seven coding benchmarks it reports. It scores 74.2 on DeepSWE and 70.0 on AutomationBench-AA, and leads open-weights models on Amazon's internal held-out tasks, where it also beats GPT-5.5 and Opus 4.8.

The page also covers how Ergo was built, with a mixture-of-experts architecture, a pretraining run with no loss spikes, and a compute-efficiency comparison against Kimi models. It closes with safety evaluations, the license terms and deployment options through Bedrock, Hugging Face and SageMaker AI.

## Reading notes

- Ergo targets long, multi-step autonomous tasks: it explores a problem, verifies its work and stops when done. Demos from a single prompt include a chess game with a computer opponent, a black hole lensing render, a rate-limiting library that passes 48 of 48 hidden tests, and a triage of 60 support emails.
- On public benchmarks, Ergo ranks #2 on DeepSWE (74.2, behind Kimi K3.1 Pro at 77.9), #2 on AutomationBench-AA (70.0) and #4 on Terminal-Bench Science 0.1 (21.3). It reports 31.5% on FrontierSWE v2 and 46.2% on Terminal-Bench 4.0.
- On the internal held-out AI SWE set (FMR-Bench), Ergo scores 65.4, the best among open-weights models, but trails Opus 5.5 (85.3) and GPT-6 Astra (80.8). It is ahead of GPT-5.5 (55.3) and Opus 4.8 (40.8).
- On AI SWE, Ergo averages 14.3 minutes and $1.41 per task, which Amazon describes as 50% faster and about 10% cheaper than Kimi K3.1 Pro (21.7 minutes, $1.58).
- On Amazon Bedrock, served on AWS Trainium3, Ergo runs at over 400 output tokens per second, more than twice as fast as comparable models. Pricing is $1 per million input tokens, $3 per million output tokens and $0.03 for cached input.
- A limited-preview turbo mode on Trainium3SR, which pairs Trainium3 with an SRAM-based chip, reaches 2,200 tokens per second. Pricing is not yet announced.
- Amazon states it does not store prompts or outputs and does not use them for training. Ergo runs on the AWS Nitro System with zero operator access.
- Weights are downloadable from Hugging Face and can be run with SGLang or vLLM, used with Claude Code, Codex, OpenCode and Kiro, or fine-tuned and hosted on Amazon SageMaker AI.
- Ergo is a mixture-of-experts transformer with 1.1 trillion total parameters and 55 billion active per token. It has a 1M-token context window and a 128K-token maximum output.
- The infrastructure was built from scratch in 11 months. Pretraining ran on large GPU clusters on AWS with 96% goodput, and post-training used a mix of accelerators including Trainium.
- Amazon estimates the base model is 19.6 times as compute-efficient as Kimi K2 Base on code and 5.9 times on documents, measured as compute needed to reach a fixed loss on held-out, deduplicated datasets.
- The scaling-law predictions for the largest model matched results closely: on code the law predicted 0.1562 and Ergo scored 0.1559, and on documents it predicted 0.4311 against an actual 0.4301.
- Safety testing covered harmful content, agentic behavior and privacy, checking both refusals and help with legitimate requests. Specialized firms evaluated Ergo under Amazon's Frontier Model Safety Framework, including cyberoperations, CBRN, loss of control and harmful manipulation.
- Customers who self-host or fine-tune Ergo are responsible for evaluating and safeguarding their own deployments.
- The Amazon Ergo Open-Weights License is free and allows running, fine-tuning, modifying, redistributing and commercial use under an acceptable use policy. Ergo is available in Kiro at launch and was announced at AWS re:Invent 2026.
