---
url: "https://danicasimic.substack.com/p/how-id-learn-agentic-ai-in-2027-if"
captured_at: "2026-12-21T14:21:03+00:00"
title: "How I’d Learn Agentic AI in 2027 if I had to start over"
domain: "danicasimic-substack-com"
---

[

![](https://substackcdn.com/image/fetch/$s_!jlbC!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F491b17c5-9b52-4f28-b66b-2deb1064cc88_2912x1632.png)

](https://substackcdn.com/image/fetch/$s_!jlbC!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F491b17c5-9b52-4f28-b66b-2deb1064cc88_2912x1632.png)

I learned concepts like Agents and Knowledge bases back in 2019 at my artificial intelligence class, but I had no idea, that in just 6 years, I’d actually utilize them. My serious contact with AI agents started in 2025, before Claude Code or Codex existed, and upskilling felt so confusing.

Now, pretty much every big LLM has agentic capabilities, and learning them is a non-negotiable, especially if you work in data, software and pretty much anywhere in tech.

If you give agentic AI six focused months starting now, you can walk through 2027 with skills and a portfolio that companies pay $200K to $500K for. This guide is the exact plan I would follow if I were starting today.

Last year, job posts asked for familiarity with AI agents, Claude Code, and workflow orchestration with n8n. But that changed. Today, they already expect you to be proficient, able to build agents that work reliably in production and can be scaled.

A lot of people have full mouth of agent usage. “I run 30+ agents behind the scene” is something I hear often, but I can’t help but wonder whether that holds any weight in what you’re actually paid to do. And this gap is exactly why AI consumers are paid less than those that build it.

Here is what the market looks like at the end of 2026, using US numbers:

![](https://substackcdn.com/image/fetch/$s_!i9iw!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb1ecd1b6-ec94-4f40-8949-680d1095d6ef_537x200.png)

Total compensation means base salary plus bonus plus stock. The $200K–$500K range in the title is realistic for mid-level to senior roles at well-funded companies. Frontier AI labs pay even more, while European salaries usually run 30–50% lower than US salaries.

Keep in mind these salaries go to people who can show working systems, not to people who finished a course.

The pay is high because companies have learned that agents that are not properly tested become expensive and fail audits. So every month in this plan ends with something you build and can show.

The prerequisites below list exactly what you need before you start. You do not need a PhD or deep math. If you are a data analyst, backend developer, data scientist, or software engineer, you are in the right place. Plan for about 10 to 15 hours a week.

Before Month 1, you need a small set of basic skills. You do not need to be an expert in any of them, but you should feel comfortable using each one. If something on this list is new to you, spend two to four weeks on it first.

1.  **Python basics.** You should be able to write functions, use lists and dictionaries, write a simple class, and install packages with pip inside a virtual environment.
    
2.  **Working with APIs.** You should know how to call a REST API, read the JSON it returns, and keep an API key safe in an environment variable instead of in your code.
    
3.  **The command line.** You should be able to move between folders, run a script, and install tools from the terminal.
    
4.  **Git and GitHub.** Your projects are your portfolio, so you need a place to publish them. Learn how to commit, push, and write a clear README.
    
5.  **Basic SQL.** Many agents read from databases, so you should be able to write simple SELECT queries with filters and joins.
    
6.  **Light math intuition.** You do not need calculus. You only need to understand what a vector is, what similarity between two vectors means, and basic probability.
    
7.  **A small budget or free tiers.** You will call model APIs every week. Free tiers from providers such as Groq and Google Gemini, and open models running on your own laptop with Ollama, can cover most of your practice.
    

> **A quick self-check:** if you can write a Python script that calls a public API, reads the JSON response, and saves the results to a CSV file, you are ready to start.

Transformers are there to understand the engine inside every agent: the large language model.

![](https://substackcdn.com/image/fetch/$s_!INYS!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd1865152-f159-4696-9a03-7bad12adf520_664x201.png)

An agent is only as good as your understanding of what the model can and cannot do. People who skip this month later struggle to explain why their agent fails.

The model never writes a whole answer at once. It predicts one token, adds it to the text, and runs again until the answer is complete.

**What to learn**

1.  How the transformer architecture works, including attention and self-attention. You should be able to explain, in plain words, how a model decides which earlier words matter for the next word.
    
2.  Tokens, embeddings, and context windows, and why they limit what a model can do. A context window is the amount of text the model can see at once. Every agent design decision later depends on it.
    
3.  How LLMs are trained, from pretraining to fine-tuning to RLHF (reinforcement learning from human feedback). This explains why models follow instructions and why they sometimes make things up.
    
4.  Reasoning models, and when they perform better than standard models. Reasoning models think step by step before answering. They are slower and more expensive, but much better at planning.
    
5.  Open-source versus closed models, and the trade-offs between them. Compare cost, privacy, speed, and quality.
    
6.  Calling LLM APIs directly and seeing how temperature and other parameters change the output. Temperature controls how random the answers are.
    
7.  One foundational paper, such as “Attention Is All You Need.” You do not need to follow every equation. Read it to understand the core idea.
    

**Tools you’ll use**

*   **Python with Jupyter or Google Colab** for quick experiments.
    
*   **Model APIs** from providers such as Anthropic, OpenAI, and Google Gemini, to call closed models.
    
*   **Hugging Face** to explore open models and their model cards, and the Transformers library to load one.
    
*   **Ollama** to run an open model such as Llama on your own laptop.
    
*   **A tokenizer tool**, such as OpenAI’s online tokenizer or the tiktoken library, to see how text is split into tokens.
    
*   **Learning resources:** Jay Alammar’s “The Illustrated Transformer” and Andrej Karpathy’s video “Let’s build GPT” explain the architecture visually.
    

**Project for this month:** Write a small script that sends the same question to two different models, one open-source and one closed, at three temperature settings. Write a short note comparing the answers, the cost, and the speed. This becomes your first portfolio piece.

In the second month, you teach the model to do things instead of only saying things. Tool use is the step that turns a chatbot into the beginning of an agent. A model that can call a search function, a calculator, or a database can act on the world.

[

![](https://substackcdn.com/image/fetch/$s_!s8Ji!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F203c93ab-7a8c-4d1a-88e7-fef609a5f36d_664x285.png)

](https://substackcdn.com/image/fetch/$s_!s8Ji!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F203c93ab-7a8c-4d1a-88e7-fef609a5f36d_664x285.png)

The model never runs a tool itself. It only writes a request in JSON, your code does the real work, and the result goes back to the model.

**What to learn**

1.  How to write clear instructions and system prompts. A system prompt is the standing instruction that tells the model who it is and how to behave. Good prompts are specific, give examples, and say what to avoid.
    
2.  How to get structured outputs, such as JSON, from a model. Agents need answers that code can read, not just text that a person can read.
    
3.  How function calling works. You describe a tool to the model, the model decides when to use it, and your code runs it and returns the result.
    
4.  How to write tools with clear descriptions. The model chooses tools by reading their descriptions, so a vague description leads to wrong choices.
    
5.  How to handle errors when a tool call fails. In real systems, APIs time out and inputs are wrong. Your agent must recover instead of crashing.
    
6.  How to track token usage and cost from day one. Agents call models many times per task, so costs grow quickly if you do not measure them.
    

**Tools you’ll likely use**

*   **The official provider SDKs** (Anthropic, OpenAI, Gemini) for function calling.
    
*   **Pydantic** to define the exact shape of the structured output you expect, and **Instructor** to get that shape back reliably.
    
*   **Provider playgrounds and consoles** to test prompts and tool descriptions before you write code.
    
*   **LiteLLM** to call many models through one interface and track the cost of each call.
    
*   **Python’s logging module** to record every tool call and every error.
    

**Project for this month:** Build an assistant that uses two or three tools, for example a web search, a calculator, and a small database lookup. Log every tool call, every error, and the cost of each conversation.

The third month is when you build a real agent: a system that plans, acts, checks the result, and keeps going until the task is done. This is the heart of agentic AI. Everything before this month prepares you for it, and everything after builds on it.

[

![](https://substackcdn.com/image/fetch/$s_!29Lf!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe9d50804-7981-4ae2-970d-090762c33e4d_650x276.png)

](https://substackcdn.com/image/fetch/$s_!29Lf!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe9d50804-7981-4ae2-970d-090762c33e4d_650x276.png)

The loop is the whole idea of an agent. After every action, the agent checks the result and decides whether to plan another step or report back.

**What to learn**

1.  The agent loop. The model plans, acts, observes the result, and repeats. Draw this loop on paper until you can explain it to a beginner.
    
2.  How to build a simple agent from scratch before using any framework. Write the loop yourself in plain Python. Frameworks are much easier to use once you know what they do for you.
    
3.  The ReAct pattern, and how planning improves an agent’s decisions. ReAct means the model writes down its reasoning, then takes an action, then reasons again about what it saw.
    
4.  MCP (Model Context Protocol), the standard way agents connect to tools and data. Instead of writing a custom connection for every service, you connect to an MCP server. MCP is now governed by the Linux Foundation’s Agentic AI Foundation and is supported across the major model providers.
    
5.  How to connect your agent to real services, such as files, databases, or a calendar.
    
6.  How strong agents are designed, by using a coding agent like Claude Code. Watch how it plans, uses tools, and checks its own work. Then copy the good ideas into your own designs.
    

**Tools you’ll use**

*   **Plain Python** for your first agent loop, with no framework.
    
*   **The MCP Python SDK** to build a small MCP server of your own.
    
*   **Existing MCP servers** for files, databases, and calendars, so your agent can use real services without custom connectors.
    
*   **Claude Code** to study how a strong agent plans, uses tools, and checks its own work.
    
*   **An official agent SDK**, such as the Claude Agent SDK or the OpenAI Agents SDK, to rebuild your agent once you understand the loop.
    

**Project for this month:** Build an agent that completes a multi-step task from start to finish on its own. For example, it could read a folder of files, find the important information, and write a summary report. Build the first version without a framework.

In the fourth month, you learn how to give your agent the right information at the right time. A smart model with the wrong information still gives wrong answers. This month is about knowledge and memory, and it is where many production agents succeed or fail.

[

![](https://substackcdn.com/image/fetch/$s_!cbRf!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc7695c0c-cb16-433d-a9bc-aa859a882b3c_656x365.png)

](https://substackcdn.com/image/fetch/$s_!cbRf!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc7695c0c-cb16-433d-a9bc-aa859a882b3c_656x365.png)

You prepare your documents once. After that, for every question the agent first decides whether searching will help, and it combines what it finds with its memory of past conversations.

**What to learn**

1.  How embeddings and vector databases make information searchable. An embedding turns text into a list of numbers, so that texts with similar meaning end up close together.
    
2.  How to build a RAG pipeline that answers questions using your own documents. RAG stands for retrieval-augmented generation: you first find the relevant passages, then give them to the model with the question.
    
3.  How to improve retrieval with better chunking, hybrid search, and reranking. Chunking is how you split documents into pieces. Hybrid search combines keyword search with meaning-based search. Reranking puts the best results at the top.
    
4.  Context engineering, which means giving the agent the right information at the right time. The context window is limited, so you must choose carefully what goes into it.
    
5.  How to add short-term and long-term memory, so your agent remembers past interactions. Short-term memory covers the current task. Long-term memory covers facts that should last across sessions.
    
6.  How to manage long tasks without overflowing the context window. Common techniques are summarizing old steps and saving notes to a file.
    

**Tools you’ll use**

*   **Embedding models**, either from an API provider or open models from the sentence-transformers library.
    
*   **A vector database:** Chroma to start on your laptop, then pgvector, Qdrant, or Pinecone for larger projects.
    
*   **BM25 keyword search** (for example, the rank\_bm25 library) to combine with vector search for hybrid search.
    
*   **A reranker**, such as Cohere Rerank or an open BGE reranker model.
    
*   **LlamaIndex or LangChain** for document loaders and chunking helpers.
    

**Project for this month:** Turn your RAG pipeline into an agent that decides when it needs to search. A simple RAG system searches for every question. An agentic one first asks itself whether searching will help, and searches again if the first results are weak.

In the fifth month, you learn when one agent is not enough and how to make several agents work together. Multi-agent systems are popular, but they are also easy to overbuild. The most valuable skill this month is knowing when not to use them

[

![](https://substackcdn.com/image/fetch/$s_!NwTG!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd1f90fa5-6677-499e-8c87-2f1094177b90_662x313.png)

](https://substackcdn.com/image/fetch/$s_!NwTG!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd1f90fa5-6677-499e-8c87-2f1094177b90_662x313.png)

Each worker has one job and its own tools. The orchestrator can also hand work to an agent built by another team through A2A, and a person approves any risky final action.

**What to learn**

1.  When one agent is enough and when a task truly needs several. More agents mean more cost, more delay, and more places for things to break. Start with one agent and add more only when you have a clear reason.
    
2.  Common patterns such as orchestrator and workers, handoffs, and subagents. In the orchestrator pattern, one agent splits the task and sends parts to specialist agents. In a handoff, one agent passes the whole conversation to another.
    
3.  One agent framework, such as LangGraph or an official agent SDK. Pick one and learn it well instead of trying five.
    
4.  How agents share information without confusing each other. Decide clearly what each agent knows and what it passes on.
    
5.  How to add human-in-the-loop approval for important or risky actions. Before an agent sends an email, spends money, or deletes data, a person should approve it.
    
6.  How agents communicate across systems using protocols like A2A (Agent2Agent). MCP connects an agent to its tools, while A2A connects one agent to another agent. Most production multi-agent systems now use both.
    

**Tools you’ll use**

*   **LangGraph** to define agents and their connections as a graph, with built-in support for pausing for human approval.
    
*   **Official agent SDKs**, such as the OpenAI Agents SDK, the Claude Agent SDK, or Google’s Agent Development Kit, as alternatives to LangGraph.
    
*   **CrewAI** if you want a simpler, role-based way to try multi-agent ideas quickly.
    
*   **The A2A SDK** to let your agent talk to an agent built by someone else.
    
*   **MCP** again, so that each agent keeps its own tools.
    

**Project for this month:** Build a multi-agent system where each agent has one clear role. For example, one agent researches, one writes code, and one reviews the result. Then write a short note that explains why you chose several agents instead of one.

The final month turns your projects into systems that real people can trust and use. This is the month that separates a $120K profile from a $250K one. Many people can build a demo agent, but few can prove that it works and keep it safe.

[

![](https://substackcdn.com/image/fetch/$s_!j4Vr!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff9601592-d78c-4d11-a2e7-1c3ef2bd1a54_663x258.png)

](https://substackcdn.com/image/fetch/$s_!j4Vr!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff9601592-d78c-4d11-a2e7-1c3ef2bd1a54_663x258.png)

Every change goes through your evals before it reaches users. Once the agent is live, traces show you what to fix next, and guardrails limit what it can do the whole time.

**What to learn**

1.  How to write evals that test whether your agent actually does its job. An eval is a set of test cases with expected results. Without evals, you cannot tell whether a change made your agent better or worse.
    
2.  How to use tracing and observability tools to see every step your agent takes. When an agent fails, the trace shows you which step went wrong and why.
    
3.  How to protect your agents against prompt injection and unsafe tool use. Prompt injection happens when text from a website, email, or file tries to give your agent new instructions. Treat all outside content as data, not as commands.
    
4.  How to add guardrails, permissions, and limits on what your agent is allowed to do. Give each agent only the access it needs.
    
5.  How to reduce cost and delay with caching, smaller models, and smarter routing. Routing means sending easy tasks to a cheap model and hard tasks to a strong one.
    
6.  How to deploy your agent so that real people can use it, not just you. Put it behind a simple web app or API and let a few friends try it.
    

**Tools you’ll use**

*   **Tracing and observability:** LangSmith, Langfuse, or Arize Phoenix to see every step and every model call.
    
*   **Evals:** promptfoo, DeepEval, or Braintrust to write test cases and run them after every change.
    
*   **Guardrails:** Guardrails AI or NVIDIA NeMo Guardrails to check inputs and outputs.
    
*   **Prompt caching** from your model provider to reduce cost and delay.
    
*   **Deployment:** FastAPI for the API, Docker to package it, Streamlit for a simple interface, and a host such as Render, Railway, or Modal.
    

**Project for this month:** Take your best agent from the earlier months and add a full eval suite, tracing, and guardrails. Then write about what you built and share it publicly to grow your portfolio. Show the eval results before and after your improvements, because that is the evidence hiring managers look for.

At the end of six months, you will have six projects, and together they tell a clear story: you understand the model, you can build agents, and you can prove they work. Here is how to turn that story into interviews and offers.

1.  **Lead with your best project, not your course list.** Put your Month 6 project at the top of your resume and LinkedIn. Describe the problem it solves, how you tested it, and what the eval results showed.
    
2.  **Show your evals.** One hiring guide calls eval skill the hardest skill to fake and the biggest lever for moving up the pay band. A public project with real tests carries more weight than another certificate.
    
3.  **Write in public.** Share one post per month about what you built and what broke. Hiring managers and recruiters find people this way, and writing also helps you understand your own work.
    
4.  **Combine agents with what you already know.** If you come from finance, healthcare, marketing, or data analysis, build agents for that field. Domain knowledge plus agent skills is a rare combination, and rare combinations are paid well.
    
5.  **Practice explaining your design choices.** In interviews you will be asked why you used one agent instead of three, or how you would stop a prompt injection. Your project notes from each month are your interview preparation.
    

Six months from now, we’ll be well into spring 2027. You can either still be thinking about learning agentic AI, or you can already have six working projects. Start with Month 1 this week.

> I’m Danica, a data scientist and AI consultant with over 10 years in tech. I hold a Master’s in Data Science, and my career has taken me through technical writing, data analysis, backend development, database administration, and AI/ML engineering. Today, I run Aurora Data Strategies, where I help companies, from startups to Fortune 500 teams, \[one sentence on what you help them do, e.g. design and build AI systems that solve real business problems\]. I have also mentored more than 100 people into tech roles, and I share what I learn with over 250,000 people on Instagram at [@codingmermaid.ai](https://www.instagram.com/codingmermaid.ai/).
> 
> ## Want to start building?
> 
> If this article made you think about building something of your own, I have created resources to help you take the first step:
> 
> *   **Agentic AI Mastery:** a three-part curriculum that takes you from LLM foundations to building multi-agent systems. It is for you if you want to understand AI agents well enough to build them for clients or your own products.
>     
> *   **The Data & AI Career Launchpad:** built from six months of working with people who were laid off and struggling to land freelance work. It helps you reposition yourself and present your skills so clients and employers see your value.
>     
> *   **Upwork Mastery:** a practical guide to setting up your profile, finding your first clients, and turning them into repeat work.
>     
> 
> You can find all of them at [stan.store/codingmermaid](https://stan.store/codingmermaid). And if you found this article useful, subscribe so you don’t miss the next one, and share it with someone who needs to read it this week.

*   [KORE1: AI Agent Engineer Salary Guide (September 2026)](https://www.kore1.com/ai-agent-engineer-salary-guide/)
    
*   [Pin: AI Compensation Salary Guide (Levels.fyi data, 2026)](https://pin.com/blog/ai-compensation-salary-guide)
    
*   [AI Engineer Insights: AI Engineer Salary (Levels.fyi data, 2026)](https://aiengineerinsights.com/blog/ai-engineer-salary/)
    
*   [Code Guide: AI Agent Engineer salary benchmarks and Europe comparison](https://cc.bruniaux.com/roles/ai-agent-engineer/)
    
*   [The AI Career Lab: Agentic AI Engineer Salary in 2026](https://theaicareerlab.com/careers/agentic-ai-engineer-salary-2026)
    
*   [FlowHunt: A2A Joins MCP at the Linux Foundation](https://www.flowhunt.io/blog/agentic-ai-foundation-a2a-mcp-standards/)
    
*   [You.com: A2A Protocol Explained](https://about.you.com/resources/a2a-protocol-explained-what-agent-to-agent-communication-solves)
    

#### Subscribe to Danica's Substack | Data Science, AI & Career

By Danica Simic · Launched a year ago

I build AI systems and teach people how to build them too. Data Science Master's, years across data and engineering roles, now running Aurora Data Strategies consultancy and helping people break into tech!
