---
title: "What’s Going To Matter In 2027 For Data Engineers?"
date: '2026-12-01T10:31:47+00:00'
category: webclip
summary: 'Author reflects on 2026 client work and argues that in 2027 data teams will focus less on coding speed and more on modeling the business, capturing tacit context, and proving analyses the business can trust.'
tags: ["data-engineering", "ai-and-llms", "data-modeling", "data-teams"]
has_commentary: false
sources:
  - title: "What’s Going To Matter In 2027 For Data Engineers?"
    url: "https://seattledataguy.substack.com/p/whats-going-to-matter-in-2027-for?utm_source=multiple-personal-recommendations-email&utm_medium=email&triedRedirect=true"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/seattledataguy-substack-com--what-will-matter-2027-data-engineers.md"
    kind: repo
---

Across several years of consulting with startups, SMBs, Fortune 500s and universities, the work shifted from the peak of the modern data stack to daily use of LLM tools like Claude Code and dashboards. Even with faster code generation and analysis, the central challenge is still understanding and modeling the business, so that data products support decisions and earn stakeholder trust.

In 2027, data engineers may take titles like AI engineer or FDE, but their real value lies in mapping business processes, capturing metadata that exists only in people’s heads, and integrating that knowledge into data models and systems. Data teams will need to prove their conclusions, gather supporting evidence from users and operations, and build actionable knowledge layers rather than rely on an AI sitting on top of a centralized but poorly integrated warehouse. Because systems of record, ERPs, politics, and incomplete data still limit automated understanding, people who can model the business and build trusted decision processes will still be needed.

## Reading notes

- Five years ago, the author left Facebook to consult in data infrastructure, spanning the rise and slowdown of the modern data stack and the emergence of the "Claude Code era".
- Early experiments with ChatGPT and Microsoft Copilot felt novel, but Claude Code marked a shift to LLMs being embedded in daily workflows.
- Longer, more elaborate emails from people who used to write briefly are cited as a sign of LLM assistance.
- Tools like Claude Dashboards signal further changes coming in 2027, prompting questions about what these advances mean for data teams.
- The modern data stack changed tools but still centered on pipelines, modeling, and dashboards; newer AI tools could alter how much of that work humans do.
- In 2026, startups, established SMBs, Fortune 500s, and universities worked on platforms like Snowflake, Databricks, Airflow, dbt, and others including Claude Code and Codex.
- Many organizations used multiple data platforms in combination, picking each where they perceived it as optimal.
- Startups tended to adopt AI quickly, creating LLM analysts to explore data more easily, helped by relatively straightforward data and business flows.
- Data at startups was not trivial but could often be mapped on a single whiteboard with relatively few caveats, supporting small, tight data teams.
- Established SMBs, often decades old, ran successful businesses but sought to improve and grow via mostly greenfield data projects.
- These SMBs sometimes had to identify which data was core, with digital businesses finding this easier than organizations with heavier physical operations.
- Fortune 500 companies had massive scale, often tying data across multiple platforms and SAP instances mapped to different business areas.
- Large enterprises frequently bought many solutions in hopes of leveraging AI, increasing platform sprawl.
- More data engineers may start using titles like AI engineer or FDE, even if their responsibilities do not fully match those labels.
- A recurring difficult task across organizations in 2026 was modeling the business itself, alongside building pipelines.
- Many businesses lack a heavy digital footprint that an LLM could scrape and convert into a useful data model automatically.
- Regardless of company size, someone usually had to interview stakeholders to understand how data moves from point A to B at the business-process level.
- Critical entities included customers, orders, freight, and health care claims, along with how they are processed, changed, dropped, or rejected over time.
- Systems like ERPs only partially capture these flows, leaving crucial details in the heads of individual employees.
- This human-centric knowledge explains why discussions about AI replacing data engineers often overlook the difficulty of capturing business logic.
- In 2026 projects, writing queries, pipelines, and dashboards was not always the hardest part.
- Data engineering work is often mistaken as primarily pipelines, ad-hoc analysis, dashboards, and data modeling tasks.
- The main goal of data teams is to make it easier for the business to answer questions that can improve decisions.
- Data teams create layers of data, analysis, and artifacts to support more informed choices, sometimes suggesting a next best action.
- For higher-level strategic decisions, data typically acts as a guide rather than delivering a definitive answer, and its guidance can be ignored.
- Even if queries and charts are produced faster, that does not guarantee the business will believe the numbers.
- The perception that outputs "look like Claude made it" can add to skepticism about automatically generated analysis.
- As more companies let employees generate analysis via quick chats with AI tools, trust issues around data and conclusions are likely to grow.
- In 2027, a big part of data team work is expected to be proving analyses correct and securing business buy-in.
- Business stakeholders often ask how the team knows a conclusion is right, reflecting concerns about data quality and logic validity.
- It is easy to run queries but harder to validate underlying data and ensure assumptions and transformations are sound.
- Well-structured data teams can allocate more time to validating conclusions by talking with users and operations managers.
- They can also look for new data sources to corroborate their findings, building confidence in results.
- Leadership values fast, well-supported answers that help them feel confident in taking action.
- Many in the business still imagine loading all data into a central location and layering AI on top to answer any question automatically.
- This imagined system resembles schema-on-read, resolving business ambiguity and nuance without heavy modeling effort.
- The author does not expect this vision to materialize soon, citing real-world constraints.
- Systems of record, ERPs, business politics, and complex business flows all hinder seamless integration and automated interpretation.
- Vendors of ERPs or CRMs often lack incentives to make data easy to integrate with other systems.
- Some tools aim to be all-encompassing platforms, like Salesforce and SAP, further complicating integration.
- Even in 2026, basic data quality problems persisted, such as incorrectly captured historical data and unpopulated fields.
- These issues make tracking and working with data more difficult, regardless of AI capabilities.
- While one might dump all datasets into Claude and hope it connects everything, the author doubts this will be accepted practice by 2027.
- Data modeling will remain important for years because it demands deep business understanding, not just technical skills.
- Many teams never fully achieve that deep business understanding, which limits what automation can do.
- Implementation patterns are already changing, with teams leaning heavily on AI to write transformation code while humans focus on design.
- A major challenge is that pure data analysis is often insufficient; important metadata lives only in a few people’s heads.
- Each of those individuals usually knows only a slice of the overall picture, so the full context emerges only when pieces are combined.
- The author expects data teams in 2027 to work more in this contextual layer, gathering and organizing such fragmented knowledge.
- Some teams will gather context only as needed for immediate use cases.
- Others will build systems that expose this context in an actionable way for broader use.
- This line of thinking often leads to knowledge graphs, but many data teams struggle to make them more than enhanced data catalogs.
- For knowledge graphs to be useful, they must be integrated into analysis workflows so that stored nuance surfaces when queries and questions are posed.
- Without that integration, knowledge graphs risk becoming isolated systems only loosely attached to the data warehouse.
- When aligning closely with the business, especially in enterprises, data teams can spend a long time exploring vertically and horizontally across stakeholders.
- Just as with technical analysis, teams must decide when they have gathered enough business input to act instead of endlessly refining.
- The aim is not to recreate a perfect one-to-one digital copy of the entire business.
- Instead, teams should capture enough context to improve decisions and refine the processes they are actively working on.
- A decade ago, the author was too focused on a migration to imagine chat interfaces generating thousands of lines of code in minutes.
- Now, with such tools common, many data professionals wonder what their role will look like if AI capabilities keep improving.
- People have long asked whether data engineering is a safe role, which is difficult to answer given frequent change.
- Historically, many data-world improvements focused on making data warehouses faster rather than changing the nature of work.
- Despite rapid change, there is still a need for people who can capture and model the business effectively.
- There is also a lasting need for teams that can build processes the business trusts when making decisions.
- At the end, the author invites readers to share their thoughts on where the data world is headed in 2027.
- The newsletter also promotes curated articles on data topics, including discussions on the pendulum between centralized and decentralized data architectures.
- Another highlighted piece explores a three-layer architecture for AI coding to improve correctness, reduce costs, and ease maintenance.
- A linked article argues that many companies centralize data without integrating it, resulting in separate customer tables from different systems that remain unconnected.
- The newsletter closes by thanking readers and encouraging likes, shares, and community growth.
