---
title: "The future of frontend will be malleable software"
date: '2026-12-26T16:35:37+00:00'
category: webclip
summary: 'The author argues frontends will become malleable: support staff and customers change the app themselves while an agent and automated checks guard quality. They built Shop Studio to test it on a webshop.'
tags: ["malleable-software", "frontend", "ai-agents", "software-factory"]
has_commentary: false
generated_by: "anthropic/claude-sonnet-5.5"
sources:
  - title: "The future of frontend will be malleable software | alexop.dev"
    url: "https://alexop.dev/posts/the-future-of-frontends/"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2026-12/alexop-dev--future-of-frontend-malleable-software.md"
    kind: repo
---

The author argues that frontends will let people change how an app works while using it, in two directions. Teammates such as support staff, designers and analysts get a private edit mode inside the product and propose changes to features for customers. Customers also reshape parts of the app for themselves, for example a gym tracker that defines "last time" per machine instead of per exercise. Which parts of an app people may change on their own is a question frontend developers will have to answer.

To test the first direction the author built Shop Studio, a Vue app that previews a webshop in an iframe. A person clicks a price, describes a change, and Claude Code edits the code in an isolated Git worktree. Automated checks and a draft pull request stand between the proposal and a developer. The author closes by arguing that the largest productivity gains come when the person who spoke to the customer can go straight to a working change, instead of passing a ticket through several handoffs. This connects to [[ai-agents-speed-bottleneck-human-sync|human sync costs capping team speed]], and the checks on design tokens and component reuse echo [[agentic-design-systems-in-2026|constraining AI with production components]].

## Reading notes

- The idea builds on Maggie Appleton's home-cooked software and "barefoot developers", people who solve problems for those around them without wanting to become professional programmers. It also builds on Ink & Switch's malleable software, where users change a tool's behavior even if the developer never added a setting for it.
- Direction one: webshops and SaaS products will get a private edit mode for the team, similar to Lovable's preview toolbar inside the shop itself. Support could click a price and describe a change, a designer could try a layout, an analyst could test it against promotions, and the team then decides together whether to ship.
- Direction two: customers build features for themselves, such as a workout log that compares against the last set on the same leg press machine but ignores the gym for barbell lifts. Such a request would rarely rise in a team backlog. In a shop, customers could build a personal view of regularly bought products, but never change what the shop charges them.
- In the Shop Studio demo, a click on a €1.89 soda price plus a prompt for price per litre made Claude update every product card. The soda comes to €5.73 per litre and the beer to €4.98. The person making the request did not need to know the component was called ProductCard.vue.
- The prompt also asked for the sale price to be used on offers. A wine reduced from €13.99 to €10.99 shows €14.65 per litre instead of €18.65. Both values look plausible and pass a type check, and the author would want a business analyst to probe the case of a discount that requires buying six bottles.
- Mechanics: a Vite plugin injects an inspector that walks up the DOM from the clicked element and collects Vue filenames from an internal `__file` property. It sends them to the editor with the element label, route, viewport width and DOM path. If Vue stops exposing that property the filename hints are lost, but the shop does not depend on them.
- The click does not decide which file Claude edits. Claude left the shared `UiPrice` component alone, because adding the calculation there would force a decision about what price per litre means for a cart total, and changed only `ProductCard.vue`.
- Hosted version as the author would build it: each proposal runs in its own Amazon Bedrock AgentCore session, where Claude Code checks out the repository and calls Claude through the company's AWS account. Vite runs in the same session and pushes updates to the browser over a WebSocket, through a proxy on the company's server that checks who may view the preview. Only after the user clicks Send to developer does a draft pull request open on a new branch, and customers keep seeing the original shop.
- Since anyone can propose a change, every change goes through the same pipeline, which reflects the software factory idea of keeping rules in the codebase so nobody has to remember them in a prompt. Claude can inspect the preview and run the TypeScript checker while editing, but cannot edit the checks that decide whether the change passes.
- Shop Studio then verifies the commit independently. It reruns the type checker, checks design tokens and component reuse, and renders the design system examples. Playwright exercises the shop like a customer: it adds a beer to the cart, searches for "Pale Ale", and checks for horizontal overflow and missing accessible names. A failing check is returned to Claude for one fix attempt, and if it still fails the change cannot be sent.
- The commit that gets approved must be the one that passed the checks, so any further small change to the preview has to be checked again. Playwright captures before and after screenshots at 1440 and 390 pixels for the pull request.
- The six checks all passed yet could not catch the wrong wine price, which remained an unchecked item on the PR checklist. For production the author would add linting and the full test suite, and turn that item into a test with the 750 ml bottle at €13.99 on sale for €10.99 expecting €14.65 per litre. Because `main` was three commits ahead when the PR opened, the checks would run again before merging.
- A developer can comment on the PR, with feedback visible in Shop Studio, or take over the branch. Only a developer can merge.
- The author expects people to eventually stop reading every diff for changes like these, which feels odd to write after building a tool that opens pull requests. Changes that every customer sees, such as the displayed price, still need agreement, whereas a personal gym tracker needs nobody's approval. The idea of fewer humans reading each diff also appears in [[how-the-claude-code-team-does-code-review|the Claude Code team's automated review layers]].
- On productivity: a five-minute implementation still leaves the customer waiting two weeks if the request travels from business to designer to mockup to ticket to refinement to developer. Context is also lost on the way, since a ticket saying "show the price per litre" drops the customer's actual question about buying six bottles.
- The author wants to build tools that let the person with the most context, such as the one who took the customer call, try a change while the product page is still open. The author expects large productivity gains only once that person can go from a customer conversation to a working change.

## Related notes

- [How I code with agents, without being 'technical'](/notes/how-i-code-with-agents-without-being-technical/)
- [Why We've Tried to Replace Developers Every Decade](/notes/why-weve-tried-to-replace-developers-every-decade/)
- [How software engineering is changing: a tale of two eras](/notes/how-software-engineering-is-changing-two-eras/)
- [8 Predictions for 2026. What comes next in AI?](/notes/8-predictions-for-2026-ai-next/)
