---
title: "What’s Going To Matter In 2027 For Data Engineers?"
date: '2026-11-30T16:44:25+00:00'
category: webclip
summary: 'Author reflects on 2026 data work and argues that in 2027 data teams will focus less on writing code and more on modeling the business, capturing tacit knowledge, and proving analyses business leaders can trust.'
tags: ["data-engineering", "data-modeling", "ai-tools", "data-teams"]
aliases: ["/notes/what-will-matter-2027-data-engineers/"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "What’s Going To Matter In 2027 For Data Engineers?"
    url: "https://seattledataguy.substack.com/p/whats-going-to-matter-in-2027-for"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-11/seattledataguy-substack-com--what-will-matter-in-2027-for-data-engineers.md"
    kind: repo
---

The author looks back on 2026 and the rise of tools like Claude Code to ask what work data teams will actually do in 2027. Across startups, SMBs, and Fortune 500s, the hardest problems were not writing pipelines but understanding how the business really works, modeling it, and convincing stakeholders that analyses are correct. AI can speed up code and transformations, yet data quality issues, fragmented systems of record, and missing historical context keep business modeling and integration difficult.

Looking ahead, the author expects data engineers to adopt titles like AI engineer or FDE while still centering on making it easier for the business to answer decision‑relevant questions. Data teams will spend more time validating conclusions with users and operations managers, finding supporting data sources, and building systems that surface human-held metadata in actionable ways. Data modeling remains crucial because it encodes deep business understanding that AI cannot infer from messy ERPs and CRMs alone. Knowledge graphs and similar approaches only help if they are embedded into analysis workflows. The goal is not a perfect replica of the business but enough context and trusted processes to improve decisions, even as AI tools continue to evolve.

## Reading notes

- Author left Facebook around the peak of the modern data stack and has since consulted on data infrastructure through its tapering and into the current "Claude Code" era.
- Early experiments with ChatGPT and Microsoft Copilot felt exploratory, but Claude Code marked a shift to LLMs becoming everyday tools for teams.
- The author noticed longer, more detailed emails from contacts, suggesting people were using LLMs to expand their written communication.
- With Claude Dashboards and similar tools emerging, the author questions what all this automation means for the role of data teams.
- Startups the author worked with adopted AI quickly, using LLM analysts to explore data, aided by relatively straightforward data and business flows and small, tight data teams.
- Established SMBs often ran successful long‑standing businesses and were doing greenfield data projects, sometimes needing time to identify their core data, especially for physical operations.
- Fortune 500s had massive, complex environments, with data spread across multiple platforms and SAP instances, and a tendency to buy many solutions to try to leverage AI.
- The author anticipates more data engineers adopting titles such as AI engineer or FDE, without asserting that existing roles map neatly to them.
- A persistent hard problem across organizations is modeling how the business operates, rather than just building data pipelines.
- Many businesses lack a rich digital footprint that an LLM could easily turn into a working data model, so human investigation is still required.
- In engagements, the author often had to map how entities like customers, orders, freight, and health care claims move through processes, who alters them, and where they fall out of systems.
- Key process details were only partially captured by ERPs and systems of record, with crucial information often residing solely in individuals’ heads.
- The author argues that discussions about AI replacing data engineers overlook how much effort goes into understanding the business rather than writing code.
- On projects in 2026, writing code was frequently not the hardest part compared with clarifying logic and business flows.
- The author reframes the goal of data teams from building pipelines and dashboards to making it easier for the business to answer questions that improve decisions.
- Data teams should create layers of data, analysis, and artifacts that support more informed decisions, sometimes guiding next actions but more often informing higher‑level strategy.
- Faster queries and charts do not guarantee that business stakeholders will trust the numbers, especially if outputs resemble generic AI‑generated content.
- The author expects more companies to generate their own analyses via chat interfaces, which may further complicate trust and adoption of data team work.
- In 2027, a major task for data teams will be demonstrating that their analyses are correct and securing buy‑in from business partners.
- When data teams present findings, they face many follow‑up questions, often centered on how they know their conclusions are right.
- Running queries is easy compared with verifying that underlying data and logic are valid, which is where much of the real work lies.
- A well‑set‑up data team can use time saved by AI to validate conclusions through conversations with real users and operations managers or by identifying corroborating data sources.
- Business leaders value fast answers but ultimately want supported answers that increase their confidence in decisions.
- The author believes many business stakeholders still wish they could load all data into one place and attach an AI that automatically resolves ambiguity and answers all questions.
- Based on the constraints of systems of record, ERPs, business politics, and real‑world business flows, the author does not see such a vision materializing soon.
- Vendors like ERP and CRM providers have limited incentive to make data easy to integrate, and some platforms, such as Salesforce and SAP, aim to be all‑encompassing tools.
- Even in 2026, the author encounters basic data issues, including poorly captured historical data and unpopulated fields that complicate tracking and analysis.
- While one might hope that putting all datasets into Claude could solve integration and modeling problems, the author doubts business acceptance of such an approach in 2027.
- Data modeling is expected to remain important for years because it combines technical work with deep business understanding that most teams lack.
- A key shift the author already observes is heavier reliance on AI to implement transforms, while humans retain responsibility for the conceptual model.
- Companies struggle because simply analyzing available data is not enough; layers of metadata live in the heads of a small number of people.
- Each subject‑matter expert typically knows only a portion of the metadata, and assembling a complete picture reveals new opportunities.
- The author foresees data teams working more in this human‑metadata layer in 2027, with some collecting context ad hoc for specific use cases.
- Other teams will attempt to build systems that expose this human knowledge in an actionable way, not just as static documentation.
- This direction often points toward knowledge graphs, but the author notes that many data teams fail to make them more than glorified data catalogs.
- For knowledge graphs to matter, they need to be integrated into the analysis workflow so that captured nuances appear when someone asks a question or writes a query.
- If knowledge systems remain detached from the data warehouse and analysis process, they tend to be neglected and underused.
- When aligning closely with the business, especially in enterprises, data teams can spend a long time exploring connections across people and processes.
- As with technical analysis, teams must decide when they have gathered enough business context to act instead of pursuing exhaustive mapping.
- The target is not a perfect one‑to‑one digital replica of the business but sufficient context to make better decisions and improve specific processes under consideration.
- The author reflects that ten years ago they might have dismissed the idea of chat interfaces generating thousands of lines of code, being preoccupied with tasks like migrations.
- Today, with AI capabilities advancing, many practitioners wonder what role they will play in a few years.
- People have long asked the author whether data engineering is a safe career, a question that is hard to answer given how quickly things change.
- Historically, many data‑world improvements were framed as making data warehouses faster rather than redefining roles.
- Despite rapid change, the author believes there will continue to be demand for people who can capture and model the business and build processes that earn business trust for decision‑making.
- The piece ends by inviting readers to share their views on where the data world is headed in 2027 and by pointing to other curated articles about data trends, AI coding architectures, and data warehouse integration challenges.
