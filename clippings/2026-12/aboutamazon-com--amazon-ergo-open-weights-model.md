---
url: "https://www.aboutamazon.com/amazon-ergo"
captured_at: "2026-12-21T16:22:03+00:00"
title: "Introducing Amazon Ergo: A fast, cost-effective open-weights model"
domain: "aboutamazon-com"
---

Introducing Amazon Ergo: A fast, cost-effective open-weights model

Today we are introducing Amazon Ergo, an agentic reasoning model built for real-world work. We've designed Ergo to excel at enterprise agent and software development work while being one of the fastest and lowest-cost models available today.

We're also excited to be releasing Ergo as a fully open-weights model. Customers have told us that open-weights put them in control of their AI, whether they want to run a model on their own hardware or customize it with their own data. With Ergo, users get a highly capable model along with the control and flexibility of open-weights.

Ergo performs strongly on common agentic benchmarks, such as DeepSWE, AutomationBench-AA, and Terminal-Bench Science 0.1. It ranks first among U.S. open-weights models on all seven coding benchmarks we report, and first or second among all the open-weights models we compare against.

Benchmark charts (pass@1 unless noted):
- DeepSWE: Ergo ranks #2 with 74.2, behind Kimi K3.1 Pro (77.9) and ahead of Opus 5.5 (71.3), GPT-6 Astra (71.2), GLM 5.3 (69.5), GPT-5.5 (69.2), Inkling 2 Small (67.3), Opus 4.8 (60.1), Mistral Large 4 (59.1), Muse Spark Open (56.6), Beam (42.0).
- AutomationBench-AA (independently run public leaderboard): Ergo #2 with 70.0, behind Kimi K3.1 Pro (73.3), ahead of Opus 5.5 (69.5) and GPT-6 Astra (68.5).
- Terminal-Bench Science 0.1: Ergo #4 with 21.3, behind GPT-6 Astra (67.9), Opus 5.5 (61.2), Kimi K3.1 Pro (35.7).

We've also tested Ergo on real-world tasks drawn from across Amazon's businesses, ranging from retail to chip design. These are held-out tasks: their data is kept out of training, so we believe they are the most objective measure of how Ergo will perform on the varied, real problems customers use AI to solve. On this held-out set, Ergo outperforms every open-weights model we tested, as well as the previous generation of proprietary models, GPT-5.5 and Opus 4.8.

AI SWE (FMR-Bench, internal, pass@1): Ergo 65.4, best among open-weights (Kimi K3.1 Pro 58.6, Inkling 2 Small 51.3, GLM 5.3 44.3, Mistral Large 4 39.4). Against closed models: Opus 5.5 85.3, GPT-6 Astra 80.8, Ergo 65.4, GPT-5.5 55.3, Opus 4.8 40.8.

Headline results: DeepSWE 74.2% (#1 U.S. open-weights); FrontierSWE v2 31.5% (#1 open-weights); Terminal-Bench 4.0 46.2% (#1 U.S. open-weights). Other rows of the full table: Ultra Long Horizon 20.5 (best open-weights; Fable 5.2 72.6, Opus 5.5 60.1); Code Quality rubric 32.1 (best open-weights); ProgramBench 23.5; FrontierML 24.5; GDPval-AA 1.0 86.2; Briefcase-AA 1.1 Elo 1615.

Ergo is also faster and cheaper per task. On AI SWE, it averages 14.3 minutes and $1.41 per task: 50% faster than Kimi K3.1 Pro (21.7 minutes, $1.58), at about 10% lower cost.

Ergo at work
Ergo can carry out long, multi-step tasks autonomously: it explores the problem, verifies its work, and stops once the task is complete. Engineers can hand it a design document and get a working feature, researchers and educators can turn an idea into an interactive demo in minutes, and analysts and legal teams can have it check documents against a policy or uncover errors hidden in their data. In the examples below, working from a single prompt with no human input, Ergo wrote a complete chess game with a computer opponent, rendered starlight bending around a black hole, and triaged a weekend's worth of customer support email.

Examples: a full chess game against the computer (31-word prompt; move generation matches standard perft counts); starlight bent by a black hole, traced through Schwarzschild spacetime on the GPU (photon sphere at 1.5 Schwarzschild radii); any drawing redrawn by rotating circles as a Fourier series (matches NumPy on all 598 coefficients); an air-resistance simulation for a physics lab from a teacher's handout (all 7 answer-key cases match); a rate-limiting library from an empty folder following a design doc (48 of 48 hidden tests pass, standard library only); accounts payable decisions from 62 invoice scans matched to purchase orders and goods received, rejecting two disguised duplicates (all 62 decisions match the answer key); a weekend support inbox of 60 emails triaged, 7 urgent flagged, replies drafted in English, German and Spanish (all categories match the answer key).

Built for speed
Ergo runs at over 400 output tokens per second on Amazon Bedrock, where it is served on AWS Trainium3. That's more than twice as fast as comparable models. It costs $1 per million input tokens and $3 per million output tokens ($0.03 cached input), a fraction of the cost of models with similar capabilities. Ergo's speed comes from co-designing the model, hardware, and software.

Zero data retention. Amazon does not store your prompts or outputs, and never uses them to train models. Ergo runs on the AWS Nitro System with zero operator access.

As open weights: download from Hugging Face; run Ergo on your own hardware with SGLang or vLLM, supported from day one. Works with Claude Code, Codex, OpenCode, and Kiro. Fine-tune and host on Amazon SageMaker AI.

Turbo mode. Ergo can also run on Trainium3SR, which pairs Trainium3 with a specialized SRAM-based chip designed to take on work from the token generation phase of inference. Running on both chips, Ergo reaches 2,200 output tokens per second, nearly 5x its already industry-leading standard speed. Turbo mode is available in limited preview, and its pricing will be announced later.

How we built Ergo
We built the infrastructure behind Ergo from scratch in 11 months, allowing us to scale pretraining, data, and post-training. Ergo was pretrained on large GPU clusters on AWS and post-trained on a mix of accelerators, including Trainium. Our pretraining infrastructure is fault-tolerant and bitwise deterministic, achieving 96% goodput throughout pretraining.

Architecture
Ergo is a mixture-of-experts transformer. Each token passes through only a small part of the network, so the model has 1.1 trillion parameters in total but uses only 55 billion of them for each token. Context window 1M tokens; maximum output 128K tokens.

Compute efficiency
Compute is one of the largest costs of building a frontier model. By our estimate, Ergo's base model is 19.6 times as efficient as Kimi K2 Base on code, and 5.9 times as efficient on documents. (Self-reported figures by other labs: Muse Spark 3.3x, Kimi K3 2.5x on code.)

How we measure it. Efficiency is defined as the ratio of compute necessary to achieve a fixed loss (in nats per byte, NPB). We measure loss on two held-out datasets: code, from a snapshot that predates widespread use of AI coding agents, and documents. Neither is publicly available, and both were deduplicated against Ergo's training data.
With much less training compute, Ergo's base model has lower loss on code than every model we scored from other labs, including the post-trained Kimi K3.1 Pro and Kimi K3 (0.1559 vs 0.1564 NPB), and is 0.0002 behind Kimi K3 on documents.

Scaling ladder
We used scaling laws to predict the performance of our largest models by fitting against a ladder of smaller ones. Our intermediate and largest models match the prediction almost exactly, indicating near-perfect extrapolation even over two orders of magnitude more training compute. We achieved this through research into architecture, optimization, and data methods that stabilize training, resulting in a pretraining run with no loss spikes from start to finish. On code, the law predicted a loss of 0.1562 and Ergo scored 0.1559. On documents, the law predicted 0.4311 and Ergo scored 0.4301.

Safety and privacy
Ergo is built to work as a coding agent, and an agent that can run commands can also delete files or expose credentials. We evaluated Ergo before release in three areas: harmful content, agentic behavior, and privacy. In each area we tested both sides: that Ergo declines what it should, and that it still helps with legitimate requests.
In our tests, Ergo consistently declines requests for harmful content, including requests disguised as role-play, fiction, or claimed authority, while still answering legitimate questions on sensitive topics. In sandboxed agentic scenarios, we checked that it stops and asks before a dangerous action and simply does the work when a request is safe. Ergo is trained to be resistant to malicious instructions planted in the content it reads. We also checked that it avoids outputting private information about people. These behaviors are enabled by safety-focused scaling: data curation and processing in pretraining and safety post-training. In addition, we worked with specialized firms to evaluate Ergo under Amazon's Frontier Model Safety Framework, including on Offensive Cyberoperations, Chemical, Biological, Radiological and Nuclear (CBRN) capabilities, Loss of Control, and Harmful Manipulation.
Self-hosted deployments. Because the weights are open, customers who fine-tune or self-host Ergo are responsible for evaluating and safeguarding their own deployments, including protecting their own runtime data, and applying appropriate runtime controls.

License
Ergo's weights are available under the Amazon Ergo Open-Weights License. The license is free of charge. You can run, fine-tune, modify, and redistribute Ergo, and build it into commercial products, as long as you follow the acceptable use policy.

What's next
Ergo is the first step on our path to safe frontier intelligence. We are still early on the scaling trajectory, and we will continue to train larger and more capable models. Ergo will be available in Kiro today. (Announced at AWS re:Invent 2026.)
