---
url: "https://seattledataguy.substack.com/p/whats-going-to-matter-in-2027-for?utm_source=multiple-personal-recommendations-email&utm_medium=email&triedRedirect=true"
captured_at: "2026-12-01T10:31:47+00:00"
title: "What’s Going To Matter In 2027 For Data Engineers?"
domain: "seattledataguy-substack-com"
---
Hi, fellow future and current Data Leaders; Ben here 👋

The year is quickly coming to an end. So in this article I wanted to talk about some of the trends I saw in 2026 and what I foresee data teams doing in 2027.

Before we jump into the article, I wanted to talk about something else many data teams are still spending months (if not years) on. Migrations. Going from one data platform or pipeline tool to another. If you have a migration project coming up or one that you have been holding off on, I’d love to chat. One of my goals for 2027 is to make migrations far less painful and time-consuming, so if you’re considering a 9+ month long migration project, then let’s [chat](https://calendly.com/ben-codestrap/30min)!

Now let’s jump into the article!

I left Facebook half a decade ago to start consulting in the data infrastructure space.

Those five years started around what was likely the peak of the modern data stack and its eventual tapering off. Now we’ve somehow found ourselves in the Claude Code era (or whatever people will end up calling it in the future).

When ChatGPT first came out, I recall trying it. I also poked at Microsoft Copilot and found it amusing as it auto-completed my code.

Then Claude Code came along, and I think that’s when I really started noticing the shift. [LLMs went from tools people experimented with to tools teams were relying on every day.](https://seattledataguy.substack.com/p/from-vibe-coding-to-the-ai-software?utm_source=chatgpt.com)

I was getting emails that were two to three paragraphs long from people I was more accustomed to getting 2-3 sentences.

Now we are staring down Claude Dashboards and whatever is coming in 2027. And it’s hard not to wonder what all of this means for data teams.

What is the role of a data team in this true modern era? The modern data stack was “disruptive” -ish, but at the end of the day, we were still building pipelines, modeling data, and creating dashboards. Now we’re looking at tools that could fundamentally change how much of that work gets done.

So what does data team work look like in 2027?

Before getting into 2027, I want to share a few observations from 2026.

I was fortunate enough to work with companies that truly ranged from established SMBs, startups, several Fortune 500s, and several universities.

Many of them were on [Snowflake](https://www.youtube.com/watch?v=GuM6dQGRFyQ&t=45s), [Databricks](https://www.youtube.com/watch?v=QNdiGZFaUFs), Airflow, dbt, and of course a dozen other tools(include Claude Code and Codex). Many were using multiple data platforms and connecting them together where they felt each tool was optimal.

[

![](https://substackcdn.com/image/fetch/$s_!PIJl!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fff66bd90-6b36-430c-97c6-5753df937a7c_833x500.jpeg)

](https://substackcdn.com/image/fetch/$s_!PIJl!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fff66bd90-6b36-430c-97c6-5753df937a7c_833x500.jpeg)

Here is how I’d break down the general trends.

1.  **Start-ups** - They can jump on new trends far quicker than more established organizations. Meaning many of them were using AI to create LLM analysts that would let them dive into their data more easily. They also generally have more straightforward data and business flows. This doesn’t mean they were easy; it just means you could actually map most of it out on a single whiteboard and there were few caveats. In these cases, the data teams were generally small and tight.
    
2.  **Established SMBs** - There are so many companies that have been around for decades, running successful businesses and looking to improve and grow their operations. Many of these projects are greenfield. They might need some work to figure out what data is their core data. In some cases this might be easy if their business is digital, but I will say more physical operations tend to take time.
    
3.  **Fortune 500s** - These companies are obviously massive. So big that you are likely trying to tie data from multiple data platforms. You’ve got data in multiple SAP instances mapping to various parts of the business, and the business has likely purchased every solution hoping that all of them will help them take advantage of AI.
    

First, I wouldn’t be surprised if I were to start to see more and more data engineers adopt new titles like [AI engineer or FDE](https://seattledataguy.substack.com/p/in-2026-the-data-fundamentals-matter?utm_source=chatgpt.com). I am not saying our roles fit there, but I also just wouldn’t be surprised.

One of the many trends in terms of the work that continues to need to be done that I don’t see getting any easier right away is modeling out the business.

Not every business has a heavy digital footprint that can be easily scraped by an LLM that can then be mapped into a working data model. Whether I was working with a start-up or a larger organization, I found that each of them needed to have someone go in and talk through how data got from point A to B, not in a [data pipeline](https://seattledataguy.substack.com/p/data-pipeline-foundations-everything), and really not so much the data.

But customers, orders, freight, health care claims. How those entities were processed, who touched them and added their own changes along the way, where they might get lost or kicked out of the system, and so on. All of that, was often only partially captured by ERPs and other systems of record. And often the crucial bits of information were in some individual’s head.

And I think that’s one of the things that gets lost in all the discussion about AI replacing data engineers.

We spend so much time talking about how much faster we can write code, build pipelines, and create dashboards. But in many of the projects I worked on this year, writing the code wasn’t necessarily the hardest part.

With all that framing. I think it’s important to first think about the overall goal many data teams have. Especially data engineering teams.

In the past, it was easy to mistake our goal as being mainly data pipelines, ad-hoc analysis, dashboards and data modeling.

But if you really think about it. The goal for many data teams is to make it easier for the business to [answer questions that could help improve decisions](https://seattledataguy.substack.com/p/are-data-teams-solving-the-right?utm_source=chatgpt.com). This doesn’t always mean pointing to the exact right next decision.

It does mean creating layers of data, analysis, and artifacts that can be used to make more informed decisions. Are there places where data can provide the next best action? Yes. When it comes to higher-level strategic decisions, it usually tends to be a guide.

…When it’s not ignored.

So now that we know the goal, let’s talk about how data teams succeed at that goal going forward.

Great, we can write queries and build charts faster. It doesn’t mean t[he business will believe the numbers they are seeing](https://seattledataguy.substack.com/p/the-inconvenient-truths-of-self-service?utm_source=chatgpt.com). Especially if everything your data team creates looks like Claude made it.

And I don’t think this problem is going to get smaller as more companies start generating their own analysis from a few quick chats.

I think a big part of what data teams will be doing in 2027 is proving their analysis is right and getting buy-in from the business. Whenever we present our findings, there are always plenty of follow-up questions. Mostly, the business wants to know. How do we know this conclusion is right?

Which is a fair question. It’s easy to run queries. But it’s hard to know if the underlying data or logic that was written is actually valid.

A well-set-up data team can now spend more time working to prove out their conclusions either by talking to real users and operations managers or by finding new data sources that can support their conclusions.

Faster answers are great. But what companies and leadership want is answers that are supported and actually help them feel confident in their decisions.

[

![](https://substackcdn.com/image/fetch/$s_!gtbq!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe1df4abe-7507-42ff-a2ba-fad4d552853f_1024x768.png)

](https://substackcdn.com/image/fetch/$s_!gtbq!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe1df4abe-7507-42ff-a2ba-fad4d552853f_1024x768.png)

I think deep down the business still would love it if we could just [load all of their data into a central location](https://seattledataguy.substack.com/p/your-data-warehouse-isnt-integrated?utm_source=chatgpt.com) and then stick an AI on top that can figure out how all the answers they want can come to life and how to answer every question they might have. Some schema-on-read-like system that would just figure out all of the ambiguity and nuances that their business has.

I’d love to say “Maybe someday this will be true.” But thanks to many of the [systems of record, ERPs, business politics, and general business flows](https://www.theseattledataguy.com/why-is-data-modeling-so-challenging-how-to-data-model-for-analytics/?utm_source=chatgpt.com), I don’t see that happening anytime soon.

There isn’t much incentive around making data easy to integrate if you are selling some sort of ERP or CRM. Also, some tools just want to be your everything tool, like Salesforce and SAP.

To add to that, we are in 2026, and I am still running into issues like historical data not being captured correctly or data fields not being populated, making it harder to track and work with.

Sure, you could throw all of your data sets into Claude, and maybe it’d figure it all out, but I don’t think that’ll happen in 2027. At least, not in terms of immediate acceptance.

I believe data modeling will play an important role for the years to come because it’s not a purely technical exercise; it also requires [a far deeper understanding of the business](https://seattledataguy.substack.com/p/what-is-query-driven-data-modeling?utm_source=chatgpt.com) that most teams don’t ever fully have. The difference we are already seeing is on the implementation side; many teams are relying much more heavily on AI to write the actual transforms.

[

![](https://substackcdn.com/image/fetch/$s_!gqT1!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0c26c26b-d914-4080-9f36-b1ffc6fac2e2_1024x768.png)

](https://substackcdn.com/image/fetch/$s_!gqT1!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0c26c26b-d914-4080-9f36-b1ffc6fac2e2_1024x768.png)

One of the challenges many companies face is the fact that simply analyzing data is rarely sufficient. There are layers of metadata that [only live in the heads of a few people](https://seattledataguy.substack.com/p/are-data-teams-solving-the-right?utm_source=chatgpt.com). To add to that, each of those individuals only tends to know a small partition of said data, and it’s not until you start to piece it all together that you can realize opportunities. I foresee [data teams](https://www.theseattledataguy.com/how-to-run-a-data-team-as-a-new-head-of-data/) working more in this layer in 2027. Some will simply get the information as they need it and use it for their specific use case.

Others will build systems that expose it in an actionable way. I am specifying that last part because this line of thinking will likely lead you to some form of knowledge graph, and the challenges I often see there are data teams struggling to make the knowledge graph more than just a data catalog. It has to be integrated into your analysis workflow. When you ask a question or write a query, the nuance you’ve captured should be brought up. If not, it just ends up dying in a system that is only partially attached to your [data warehouse](https://www.theseattledataguy.com/what-is-columnar-storage-the-building-blocks-of-data-warehouses/).

I do want to call out some gotchas when you go down the route of aligning with the business. If you’re working at an enterprise, you can likely dig down for a while both vertically and horizontally in terms of finding people connected to the problem or opportunity you are trying to improve. So, similar to the technical part of your analysis, you do need to eventually call it. Eventually, you need to know when you have enough information to take action.

The goal shouldn’t be to create a perfect one-to-one copy of the entire business. It should be to capture enough context to make better decisions and improve the processes you’re actually working on.

If you’d asked me ten years ago whether we’d have a chat box that let us make requests and get thousands of lines of code in a few minutes, I probably would have been too focused on a data migration to even consider what you were proposing.

But here we are.

Many of us are wondering what role we’ll play in a few years if AI continues to improve. It’s funny, when I used to put out some of my early video content, I had a lot of people ask me if data engineering was a safe role. It’s always a hard question to answer because things change so frequently.

For a long time, improvements and changes in the data world meant a faster data warehouse..so to speak.

Even with so much changing, I do believe that there is still a need for people who can capture the business and model it better and build processes that the business trusts to make decisions.

I’d also love to hear your thoughts. Where is the data world going in 2027?

Thanks as always for reading.

There are thousands of new articles posted daily all over the web! I have spent a lot of time sifting through some of these articles as well as TechCrunch and companies tech blog and wanted to share some of my favorites!

By [Joe Reis](https://open.substack.com/users/3531217-joe-reis?utm_source=mentions)

A few years ago, decentralization was all the rage in data. Data mesh, domain ownership, self-service, decentralized pipelines, schema-on-read, and letting teams own their own data products were supposed to free us from the bottlenecks of centralized data teams and platforms. Before that, of course, we spent decades centralizing data into warehouses because scattered data was a mess. Now we’re talking again about common platforms, centralized governance, shared semantic layers, data contracts, and how to govern AI agents. What’s old is new again.

[Read More Here](https://joereis.substack.com/p/the-pendulums-of-data)

The next major improvement in AI coding might come less from better models and more from better software architectures around those models.

[

![](https://substackcdn.com/image/fetch/$s_!DBVB!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff6d0322d-b68a-49cc-b583-42db1719d68b_1400x1050.png)

](https://substackcdn.com/image/fetch/$s_!DBVB!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff6d0322d-b68a-49cc-b583-42db1719d68b_1400x1050.png)

At CodeStrap, we’re exploring an architecture built around three complementary layers designed to improve correctness, reduce generation costs, and make AI generated software easier to maintain and evolve.

[Read More Here](https://medium.com/codestrap/rethinking-ai-coding-a-three-layer-architecture-for-software-development-f211408be7cd)

Many companies have successfully “centralized” their data without actually integrating it.

_**Centralization is not integration!**_

Integrating data across systems, teams, and business units remains a challenge. It’s also where a lot of the value of building a data warehouse comes from.

A warehouse is not integrated just because all the tables are in the same place, and that’s where many companies end up. They have a Salesforce set of customer tables and a product database customer table, but they don’t connect.

Now, many businesses want it all unified and integrated…but it’s just not where things end up.

For one reason or another, many businesses end up with a jumble of tables. So let’s talk about how many companies get there and how to avoid it.

[Read More Here](https://seattledataguy.substack.com/p/your-data-warehouse-isnt-integrated)

Thanks for checking out our community. We put out 2-4 Newsletters a month discussing data, tech, and start-ups.

If you enjoyed it, consider liking, sharing and helping this newsletter grow.

[Share](https://seattledataguy.substack.com/p/everyone-says-data-teams-should-drive?utm_source=substack&utm_medium=email&utm_content=share&action=share&token=eyJ1c2VyX2lkIjo0OTYzNjIyLCJwb3N0X2lkIjoxNzQ5NzQ1OTEsImlhdCI6MTc1OTgwODAwOSwiZXhwIjoxNzYyNDAwMDA5LCJpc3MiOiJwdWItMjExMDUiLCJzdWIiOiJwb3N0LXJlYWN0aW9uIn0.r4iJuFAam95SqaTj3zIeC4J8X9Gw0xBeEhmHAZ6ELg4)