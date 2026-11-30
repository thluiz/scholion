---
url: "https://www.linkedin.com/pulse/elixir-developer-interview-questions-hand-candidate-burdick-thomas-0nwle"
captured_at: "2026-11-30T13:29:50+00:00"
title: "Elixir Developer Interview Questions: Hand the Candidate Broken Code"
domain: "linkedin-com"
---

By: Jennifer (Burdick) Thomas, Recruiting Manager - Kore1
Elixir Developer Interview Questions: Hand the Candidate Broken Code
Publicado em 26 de nov. de 2026

The best Elixir developer interview questions put broken code in front of the candidate and ask what happens next. At KORE1, we screen with versions of these, and 3 do most of the work: spotting a design fault on paper, predicting what a supervisor does after repeated crashes, and tracing a memory climb.

A Definition Tells You What Someone Read

A definition question can't show whether a candidate has ever operated anything. Ask what a GenServer is. Ask what the BEAM is. Ask what "let it crash" means. One weekend with a book covers all of it.

The answers sound identical from a hobbyist and from someone who's carried a pager for 5 years. Same words. Same confidence. That's the problem.

The people you want aren't hunting. The Stack Overflow 2025 Developer Survey ranks Elixir third among the most admired programming languages at 66%, so engineers who write it tend to stay put, and a slow loop loses them to the other conversations they've already got running.

Full disclosure: KORE1 collects a fee once an Elixir engineer from our shortlist signs an offer and starts, and an engineer who can't keep a service up overnight means we run the search twice. Discount my advice accordingly.

Print This Module and Say Nothing

Hand over a short GenServer that caches exchange rates. Paper, not a screen. Nobody runs it. Then say nothing for 10 minutes, because the module carries 6 faults:

The blocking call: the HTTP request runs inside the callback, and a GenServer handles one message at a time, so every caller queues behind the slowest fetch while the default 5-second call timeout runs out on everyone waiting.
The atoms: String.to_atom on caller input. Atoms never get garbage collected. The default table caps at 1,048,576, and a loop of unique strings can bring a node down.
The crash: one failed request raises, the server dies, and its whole map dies with it. It restarts empty. Every caller refetches at once.
No expiry. For exchange rates, that's a bug by itself.
One process for every read. An ETS table would skip the line.
No status check. An error page from a bad day becomes the cached rate for good.

Strong candidates ask what the cache is for before they circle anything. They find the blocking call first and usually spot the atoms second, while the status code, the one that quietly poisons the cache for good, gets found by very few.

Then ask for the rewrite. Where does a slow fetch go so it can't block a read? Good answers move it into a Task under a Task.Supervisor or a separate refresher process, keep the rates in ETS, store an expiry beside each one, and decide what a caller gets when the rate is stale and the outside service is down. That last call belongs to the business. Say so out loud.

Ask What Happens After the Fourth Crash

A supervisor that gives up takes everything under it down. So ask where the giving up should stop.

Here's the setup. One worker in a small tree crashes 4 times in 5 seconds. By default, a supervisor tolerates 3 restarts in that window. The 4th crash makes it quit, stop every other child, and exit, and the failure climbs to whatever supervises it, which in a mix release means the whole node shuts down if that's the top of the tree, because applications start in permanent mode. One flaky card processor. Endpoint gone, database pool gone, node gone.

Strong candidates reach for the same repairs:

Put the risky worker in its own subtree, so giving up costs one branch and not the trunk.
Raise the intensity or add backoff when the failure is an outside service that'll come back.
Ask whether the worker needs a restart at all.

The weak answer is "it restarts." Full stop.

Do the Pool Math Out Loud

Ecto's default pool is 10 connections. A checkout handler inserts an order, calls the card processor, and updates the order, all inside one transaction. Then the processor starts taking 8 seconds.

Ten connections divided by 8 seconds is a ceiling of about 1.25 checkouts a second, and everything else waits in the queue and eventually fails, including pages that never touch checkout, because they draw from the same 10 connections. Ouch.

A strong candidate does that arithmetic aloud, then moves the outside call out of the transaction and names the cost, since the order can now exist without a charge. The better ones add an idempotency key so a retry can't charge twice. The weak ones raise the pool to 50. That just moves the failure to the database. Easy. Not an answer.

Who Should Use This Loop, and Who Shouldn't

Pick the questions by seat. Don't ask everything.

Real-time layer (chat, presence, live dashboards): the mailbox, LiveView memory, and the node in the middle of the night.
Payments and settlement: supervision, more than one node, and the job that ran twice.
Phoenix product team: the database pool and LiveView memory. Picture 500 rows in each connected LiveView and 4,000 users. That's 2,000,000 row copies, roughly 4 GB at about 2 KB a row. Streams are the usual fix.
Rails-to-Elixir migration team: the printed module, the pool, and one judgment question.

This loop fits seats that own production Elixir. It doesn't fit an early-career hire who's still learning pattern matching, where function heads and pipes tell you more than a network partition question ever could.

We help engineering teams build an Elixir interview loop that tests judgment instead of vocabulary. KORE1's IT searches average 17 days from intake call to accepted offer, and 92% of the people we place are still with the client a year later. Elixir searches run longer than that average.

Take One Module Off Your Own Repo

Pick the module everyone's slightly afraid of, strip the timeouts, the supervision, and the comments, print it, hand it to the next finalist, and watch what they ask first before they touch a single line. Then wait.

What they miss tells you which hour to schedule next. The supervision tree, the partition and duplicate-job questions, and a side-by-side of how a strong answer and a rehearsed one sound are all in my full guide to interviewing Elixir developers in 2026.

#ElixirDevelopers #Hiring #SoftwareEngineering
