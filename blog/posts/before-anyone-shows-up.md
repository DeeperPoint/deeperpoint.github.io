---
title: "Workshop Notes: Before Anyone Shows Up"
date: 2026-12-29
slug: before-anyone-shows-up
stream: workshop-notes
series: tuning-a-thin-market
series-title: "Tuning a Thin Market"
series-position: 1
series-description: "The parts for building a thin-market marketplace now exist. This series is about fitting them to a particular market: how it finds matches, what it needs to know, and how to test the choices on invented people before real ones depend on them."
tags: [thin-markets, market-design, ai, cosolvent, clientsynth, marketforge, explainer]
summary: "DeeperPoint's marketplace tools are nearly ready to use together, and the recipe for using them has been tried in prototype. The next question is harder: how do you tune a marketplace to fit one market, before anyone has joined it?"
estimated-read: 4 min read
---

<figure class="blog-hero">
  <img class="blog-hero__img" src="../images/blog/before-anyone-shows-up-hero.jpg" alt="An organizer in an empty market hall, moving a tiny wooden figure in a scale model of the market" loading="lazy">
  <figcaption>AI-generated illustration</figcaption>
</figure>

Imagine an association that spends a year building a marketplace for its members. It recruits 60 growers and 25 buyers, trains someone to answer the phone, and opens. Three months later most of them have stopped logging in. The software had been leaving out good matches because of one badly chosen rule, and nobody noticed until the members had drifted away.

The rule can be fixed in an afternoon. The members are harder to bring back. In a [thin market](../thin-markets.html), where willing buyers and sellers exist but seldom find each other, those 85 may be most of the people there are.

DeeperPoint is an open research and development initiative that I pay for myself. Its aim is to help organizations build marketplaces for markets like that one. The work has reached the point where a story like this is the next problem to solve, so this seems a good time to say where things stand and what comes next.

I think of the work in three phases. They overlap, and what we learn in the third will send us back to the first two.

## Phase 1: the parts

A marketplace for a thin market needs three things that ordinary marketplace software doesn't supply. All three are open source.

- **[Cosolvent](../mf-cosolvent.html)** runs the marketplace. It holds the profiles, finds the matches, explains them, and draws on a library of reference material about the trade.
- **[ClientSynth](../mf-clientsynth.html)** invents participants, so that a marketplace can be tried out before it has any.
- **A market wiki** holds what people in the trade know: the rules, the customary contracts, the vocabulary. AI helps write it, and people check it.

Each part works by itself. The remaining job is joining them, so that knowledge written in a wiki reaches the marketplace without somebody carrying it across by hand. That link is being built now. When it is done, a developer will be able to go from a wiki to a working demonstration with the standard parts. It will be a first usable version, good enough for demonstrations. Opening to real members will take more work.

## Phase 2: the recipe

Good parts don't tell you what to do on Monday morning. [MarketForge](https://github.com/DeeperPoint/MarketForge#readme-ov-file) is a recipe for building a marketplace, with AI as a key tool for assembling and refining it. AI helps research and write the wiki, invents the participants, and helps a developer put the parts together. People decide what the market needs and check what the AI produces. The recipe's first product is a digital twin, a working copy of the marketplace filled with invented participants.

This phase is a prototype. One twin, for job matching, is running ([you can try it from the demos page](../demos.html), after a sign-in by email), and a second, for spare manufacturing capacity, is close to ready. Building them taught us things that the written recipe doesn't yet say. Some of its stages have been proven once, and others are still outlines. It needs to be followed by somebody who didn't write it.

## Phase 3: the fitting

Every market needs its own answers to questions like these:

- How much should be settled by looking things up, and how much by asking an AI to judge?
- How would you know that a good match had been missed?
- Which questions belong in a profile, and which will make people give up?
- What does the wiki need to know, and which pages make no difference?
- When a match fails today, what would make it worth another look?

The association in the opening got one of these wrong. Some of them are very expensive to change once a market is open. If the profile asks the wrong questions, every member has to be asked again. If a confidential detail reaches the wrong party, it can't be recalled.

On a twin, mistakes are cheap. We can change a rule, run the matching again and see who disappeared. We can plant good matches among the invented participants and count how many are found. If the design is wrong, no real member is lost. That is one of the main reasons for building a twin first.

I should be plain about how early this is. We have questions and a draft method, and we have not run an experiment yet. This series is where the work starts.

A twin also has limits. It shows how a design behaves. It can't show that real people will join, trust the market or pay for it. That judgment belongs to the sponsor, the organization that wants the market to exist and pays for it. No sponsor has signed on yet, and no marketplace built this way has opened to real people.

## What the series will cover

The next post explains why each marketplace is built to fit its market, when one product for everybody would seem simpler. Then we turn to matching, because it decides whether anyone gets something useful from the marketplace. The first question there is cost: what happens when a thousand growers meet a thousand buyers, and an AI could read every pair? Then come missed matches, matches that aren't ready yet, and matches that go stale. After that I hope to look at what a piece of knowledge is worth, how invented people should behave, and obstacles such as trust and changing rules.

Most of the posts follow the same two invented people, a farmer with an unusual wheat and a baker who wants it. Each post says what works today, what is still an idea, and how we might test it. When we have results I'll report them, including the ones that go against us.

If you have run a market, a registry or a referral service, you have probably met some of these problems already. What did you have to change after you opened that you wish you had known before? I would like to hear about it, especially if it went badly.

*The association in the opening is imagined.*
