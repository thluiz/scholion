---
url: "https://alexop.dev/posts/the-future-of-frontends/"
captured_at: "2026-12-26T16:35:37+00:00"
title: "The future of frontend will be malleable software | alexop.dev"
domain: "alexop-dev"
---

Would you build a feature if you knew only one person would use it?

What if I’m that person and I’m happy to build it myself?

![A hand pulls a pink thread from the corner of a browser window.](https://alexop.dev/.netlify/images?url=_astro%2Freshape.B_VFDXeb.webp&w=1024&h=577&dpl=6b2f27fc51bcaf6d6c51ccb3)

I keep thinking about [Maggie Appleton’s talk at Local-First Conf](https://www.youtube.com/watch?v=qo5m92-9_QI) in Berlin in 2024. One of my favourite examples of what she calls [home-cooked software](https://maggieappleton.com/home-cooked-software) is an app Robin Sloan built so his family could send each other short videos.

I built [my own writing app](https://alexop.dev/posts/stop-using-the-clanker-for-my-writing/). While writing my first post in it I already had a list of things I wanted to change.

I could open the code and change them. But what if I liked the app I was already using and only wanted to change one thing?

That’s what I like about [malleable software](https://www.inkandswitch.com/essay/malleable-software/). I can change how a tool works while I’m using it, even if the developer never thought of adding a setting for it.

I see this going in two directions.

## Your team builds features for your customers

[#](#your-team-builds-features-for-your-customers)

You probably know someone who builds ridiculously complex spreadsheets that half the company ends up using.

Maggie calls people like that [barefoot developers](https://www.youtube.com/watch?v=qo5m92-9_QI&t=930s). They enjoy solving problems for the people around them. They don’t necessarily want to become professional programmers.

![A gardener shows the watering schedule she built on her laptop while a neighbour waters the tomatoes.](https://alexop.dev/.netlify/images?url=_astro%2Fbarefoot.BBvzdUId.webp&w=1672&h=941&dpl=6b2f27fc51bcaf6d6c51ccb3)

A barefoot developer builds a little app so everyone in the community garden knows whose turn it is to water the tomatoes.

Say we run a webshop. Someone in support keeps getting the same question about our prices and has an idea for how to display them differently.

I can open the repository, start Claude Code and try their idea. Why should they have to wait for me? They already have the shop open.

I think most webshops and SaaS products will have a private edit mode for their teams. Imagine something like [Lovable](https://docs.lovable.dev/features/preview-toolbar) inside the shop itself.

The person in support could click on a price and describe the change. A designer could try a different layout. A business analyst could check how it works with our promotions. Then we could decide together whether to ship it.

![A support teammate adds a price tag to a drink in the webshop. Two customers see the same tag on their phones.](https://alexop.dev/.netlify/images?url=_astro%2Fteam.CeLnsWKW.webp&w=1672&h=941&dpl=6b2f27fc51bcaf6d6c51ccb3)

The team can try the new price label before customers see it.

## Your customers build features for themselves

[#](#your-customers-build-features-for-themselves)

I’m even more interested in what I could do as a customer.

Let’s say I train at two gyms. Both have a leg press. On one machine I can move a lot more weight than on the other.

My gym tracker shows me what I lifted last time. The problem is that last time I was at the other gym.

I’d like to tell the app what I mean by “last time”.

> When I log a leg press, show me my last set on this machine. For barbell exercises, show me my last set regardless of the gym.

![A gym member slots a custom progress chart into his own workout tracker.](https://alexop.dev/.netlify/images?url=_astro%2Fgym.YPELl6T6.webp&w=1672&h=941&dpl=6b2f27fc51bcaf6d6c51ccb3)

Only my workout log changes.

I doubt this would make it very far up the team’s backlog. Why should it have to?

The app already has my workout history. Let me tell it which machine I’m using and save that comparison for my next workout.

Even in a webshop I’d like to build my own view of the products I buy regularly. I could sort them by how much the price has changed since my last order. I shouldn’t be able to change what the shop charges me.

That’s a question I think we’ll have to answer as frontend developers. Which parts of the app can people change for themselves?

## I tried the first idea with a webshop

[#](#i-tried-the-first-idea-with-a-webshop)

I built [Shop Studio](https://github.com/alexanderop/shop-studio) to see how far someone in support could get without opening a terminal.

In my example shop a 330 ml can of orange soda costs €1.89. A 500 ml can of beer costs €2.49. Which one is cheaper per litre?

![Shop Studio with the assistant on the left and the €1.89 price of a can of orange soda selected in Grove Market on the right.](https://alexop.dev/.netlify/images?url=_astro%2Feditor.Cy4e8Ion.webp&w=1920&h=1200&dpl=6b2f27fc51bcaf6d6c51ccb3)

Shop Studio attaches the selected price to my prompt on the left.

I clicked on €1.89 and typed this.

![Show the price per litre under each drink's price so I can compare sizes. Use the sale price for offers.](https://alexop.dev/.netlify/images?url=_astro%2Frequest.DPPqJo_-.webp&w=724&h=378&dpl=6b2f27fc51bcaf6d6c51ccb3)

Then I switched the preview to mobile.

![Helles Lager costs €2.49 or €4.98 per litre. Blood Orange Soda costs €1.89 or €5.73 per litre.](https://alexop.dev/.netlify/images?url=_astro%2Fmobile.DYWtEP-b.webp&w=390&h=336&dpl=6b2f27fc51bcaf6d6c51ccb3)

The cheaper can is more expensive per litre.

The orange soda costs €5.73 per litre. The beer costs €4.98.

I clicked on one price and Claude changed every product card. I didn’t have to know there was a Vue component called `ProductCard.vue`.

## Did Claude use the sale price?

[#](#did-claude-use-the-sale-price)

The last sentence of my prompt was the one I wanted to check myself.

> Use the sale price for offers.

![A 750 ml Sauvignon Blanc reduced from €13.99 to €10.99. The card shows €14.65 per litre.](https://alexop.dev/.netlify/images?url=_astro%2Foffer.oH9Vo3wc.webp&w=376&h=500&dpl=6b2f27fc51bcaf6d6c51ccb3)

A 750 ml bottle of wine used to cost €13.99. Now it costs €10.99. If Claude had used the old price, the card would say €18.65 per litre. It says €14.65.

Both numbers look reasonable. Both pass a type check.

Here’s where I’d want our business analyst to try it. What price should we show if you only get the discount when you buy six bottles?

## How I connected the shop to Claude Code

[#](#how-i-connected-the-shop-to-claude-code)

I call Shop Studio a custom UI harness. It’s a Vue app that lets me point at something in the shop, ask Claude Code to change it and try the result.

How does Claude get from a click on €1.89 to `ProductCard.vue`?

I run the shop in an iframe. A [Vite plugin](https://github.com/alexanderop/shop-studio/blob/3ce96d9250e9a8d5b967c44284b9c3b91b8bc931/apps/server/preview-worker.ts#L18-L23) injects an inspector into the preview. When I select the price, the inspector starts at the element I clicked and walks up the DOM. At each step it looks for a Vue filename.

apps/server/inspector.jsjs

```
const file = node.__vueParentComponent?.type?.__file
if (file) files.push(file.split('/').pop())
```

Yes, I’m using a Vue internal here. If Vue stops exposing `__file`, I lose the filename hints. The shop itself doesn’t depend on them.

The [inspector](https://github.com/alexanderop/shop-studio/blob/3ce96d9250e9a8d5b967c44284b9c3b91b8bc931/apps/server/inspector.js#L73-L104) sends the filenames back to the editor along with the element’s label, the route, the viewport width and the DOM path.

I wouldn’t want a click to decide which file Claude edits. The shop uses a shared `UiPrice` component. If we added the calculation there, we’d have to decide what a price per litre means for a cart total.

Claude [changed one file](https://github.com/alexanderop/shop-studio/pull/2/files), `ProductCard.vue`. It added the price per litre below `UiPrice` and left the shared component alone.

Each proposal gets its own Git worktree. Claude edits the files there and Vite updates my preview. Customers still see the original shop.

## How I’d run this in the cloud

[#](#how-id-run-this-in-the-cloud)

For this demo I ran Shop Studio locally with my own Claude Code subscription. Someone in support shouldn’t need my laptop to be open.

Here’s how I’d build the hosted version. Imagine you’re in the shop answering a customer question. You switch to edit mode, click on €1.89 and ask the shop to show the price per litre.

![A support teammate asks for a price label. An agent edits a copy of the shop in the cloud. She tries the live preview and accepts it. A developer gets a draft pull request.](https://alexop.dev/.netlify/images?url=_astro%2Fworkflow.gVRAQ6ez.webp&w=1254&h=1254&dpl=6b2f27fc51bcaf6d6c51ccb3)

You can keep asking for changes in the preview. Only when you click Send to developer does Shop Studio open a pull request.

I’d give each proposal its own [Amazon Bedrock AgentCore session](https://aws.amazon.com/blogs/machine-learning/extend-claude-code-to-remote-sessions-on-amazon-bedrock-agentcore-with-security-controls/). Inside it, Claude Code would check out a copy of the shop’s GitHub repository and use the company’s AWS account to call Claude through Bedrock.

I’d run Vite in that same session. That’s the bit I like about [this AWS example](https://aws.amazon.com/blogs/machine-learning/preview-web-apps-live-as-your-coding-agent-builds-them-with-amazon-bedrock-agentcore-runtime/). The browser loads the shop from Vite. When Claude saves `ProductCard.vue`, Vite tells the browser what changed over a WebSocket. The preview updates and you can keep using it.

The AWS demo runs a proxy on your laptop. I’d put that proxy on our server instead. It would check who can access the preview and forward both the page requests and the WebSocket connection. All you’d need is your browser.

Once the checks pass and you’re happy with the preview, you click **Send to developer**. Shop Studio would push the exact revision you tried to a new branch and open a draft PR. Customers would still see the original shop.

AWS has two examples you can try on GitHub. One shows [how to preview a running app as the agent edits it](https://github.com/awslabs/agentcore-samples/tree/main/01-features/02-host-your-agent/01-runtime/03-advanced/16-session-endpoints). The other shows [how Claude Code checks out a repository, runs tests and opens a pull request](https://github.com/aws-samples/sample-remote-coding-agent).

## Anyone can propose a change. What if the code is bad?

[#](#anyone-can-propose-a-change-what-if-the-code-is-bad)

I can break the cart with a prompt just as easily as someone from support can.

So every change should go through the same pipeline, whoever wrote the prompt.

This is where [the software factory](https://alexop.dev/posts/the-software-factory/) comes in. As developers we put our rules in the codebase. Nobody should have to remember to add “please run the tests” to their prompt.

Here’s what happens in Shop Studio before I can send a change to a developer.

1.  While Claude edits the shop, it can inspect the preview and run the TypeScript checker itself. It can’t edit the checks that decide whether the change passes.
2.  Shop Studio checks the commit independently. It runs the type checker again, checks design tokens and component reuse, and renders the design system examples.
3.  Playwright tries the shop like a customer. It adds a beer to the cart and checks that the count goes up. It searches for “Pale Ale” and makes sure the Helles Lager disappears. It also checks for horizontal overflow and missing accessible names on controls.
4.  If the change breaks a check, Studio sends the error back to Claude. Claude gets one attempt to fix it. Studio runs the checks again. If they still fail, I can’t send the change.

Playwright runs the shop before and after the change at 1440 and 390 pixels. That’s where the four screenshots in [my draft pull request](https://github.com/alexanderop/shop-studio/pull/2) come from.

![The draft pull request lists three acceptance criteria, including the discounted bottle. It flags that main is three commits ahead and only ProductCard.vue changed.](https://alexop.dev/.netlify/images?url=_astro%2Freview.CEkLV4Ho.webp&w=1592&h=600&dpl=6b2f27fc51bcaf6d6c51ccb3)

The last sentence of my prompt made it into the review checklist.

[The commit I approve has to be the one that passed the checks](https://github.com/alexanderop/shop-studio/blob/3ce96d9250e9a8d5b967c44284b9c3b91b8bc931/packages/core/proposal.ts#L114-L122). If I ask Claude for one more small change, we have to check that version too.

## What the six checks can’t tell me

[#](#what-the-six-checks-cant-tell-me)

Look at the unchecked box next to the wine. All six checks passed, but none of them would have caught €18.65 per litre instead of €14.65.

For a production shop I’d add linting and the project’s full test suite to the pipeline. I’d also turn that checkbox into a test.

*   Render the product card for a 750 ml bottle that normally costs €13.99.
*   Put it on sale for €10.99.
*   Check that the card shows €14.65 per litre.

Now the next person who changes how we display prices can forget about that particular bottle. The test will still run.

By the time I opened the PR, `main` was three commits ahead. I’d run the checks again with those changes included before merging.

Today a developer can comment on the PR and I’ll see their feedback in Shop Studio. They can also take over the branch. Only a developer can merge it.

## Will we still read pull requests?

[#](#will-we-still-read-pull-requests)

I think we’ll eventually stop reading every diff for changes like this. It feels a bit funny to write that after building a tool that opens pull requests.

For the webshop we still need to agree on which price to show because every customer will see it.

For my gym tracker I don’t need anyone to agree with me. I just want to go to the gym tomorrow and see what I lifted on that machine last time.

## Where I think we’ll see the biggest productivity gains

[#](#where-i-think-well-see-the-biggest-productivity-gains)

Let’s say I can now implement the price per litre in five minutes. How long did it take for the ticket to get to me?

If we still work like we did in 2025, someone from the business talks to a customer, then sits down with a designer. They go back and forth on a mockup. Someone writes a ticket. We discuss it in refinement and eventually I pick it up.

I can finish the ticket in five minutes and the customer can still wait two weeks.

What bothers me even more is how much we lose along the way. By the time the ticket gets to me it might say “Show the price per litre.”

But imagine the customer asked “Do I have to buy six bottles to get that price?”

The person who took that call knows why the customer was confused. They probably know which other promotions cause the same problem. I’d love for them to try a change while they still have that product page open.

The first time we sit down together, they can show me the shop.

> I tried this yesterday. It works for individual bottles. What should we do about the six-pack?

![In 2025, support passes a ticket through design to a developer. In 2027, support edits the price label in a shop preview and reviews it with the developer as automated checks pass.](https://alexop.dev/.netlify/images?url=_astro%2Fhandoffs.CQc47AhX.webp&w=1672&h=941&dpl=6b2f27fc51bcaf6d6c51ccb3)

In 2025, I got a ticket. In 2027, I hope the person who spoke to the customer can show me a working change.

As a frontend developer I want to build the tools that let anyone on the team do that. It’s also why I care so much about the software factory. The person in support shouldn’t need to know which tests to run or how to get a private preview.

I think we’ll only see huge productivity gains once the person with the most context can go straight from a customer conversation to a working change.
