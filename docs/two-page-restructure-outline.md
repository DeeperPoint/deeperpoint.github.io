# Outline: restructuring "Why Markets Don't Form" and "What We're Building"

Draft of 2026-12-11, page 2 reordered 2026-12-12, for the owner to mark up. Nothing here is built yet, except where a section says "live".

## The idea

The development-logic deck makes one claim and follows it through: the same few causes keep many different markets thin, so one design can serve many, and six tests of rising cost show how far that claim has been checked. The two pages would carry the same chain, split at the point where the problem ends and the design begins.

| Deck slide | Page |
|---|---|
| Deals that should happen, and do not | Why Markets Don't Form |
| Fourteen obstacles to a deal | Why Markets Don't Form |
| Each resistance sets a design requirement | What We're Building |
| One toolset, set up again for each market | What We're Building |
| Six tests, each cheaper than the one after it | What We're Building, and a band on Home |
| Where a department or an association comes in | What We're Building |

Rulings already applied: the research gets one paragraph beside the list (11 December); the US$5 to 10 trillion estimate stays; 6a is shown with the list.

## Page 1: Why Markets Don't Form (`market-physics.html`)

About 700 words, down from about 1,200.

1. **Heading.** The page title becomes "Why Markets Don't Form", the same words as the menu. "The Market Physics of Thin Markets" and the label "The Science" go. One sentence under it: willing buyers and sellers who never find each other, trust each other or finish a deal.
2. **Deals that should happen, and do not.** The deck's three cases, with their pictures: spare machine time, a carpenter with no certificate, farmland with no successor. Then the two-sentence definition of a thin market and the existing "What makes a market thin?" figure. The long thick-market paragraph (the stock exchange, Amazon) is cut to one sentence.
3. **The same few causes.** One paragraph, taken from today's "How Markets Get Built Today": each market is treated as a new problem, its builder meets the obstacles one at a time, and nobody sees that they are the same obstacles. This is the claim the rest of the site rests on, so it is stated here as a claim.
4. **Fourteen resistances.** Live since 11 December: the tiles in two groups, 6a beside Opacity, each opening its card, and the paragraph on the research.
5. **Where the older remedies run out.** The existing paragraph on brokers, standards, insurance, escrow and contracts, then the US$5 to 10 trillion estimate with its link to how the estimate was made.
6. **The bridge.** One line: each resistance sets a requirement for the design. Buttons to What We're Building, the Intervention Matrix and the white paper.

Leaves this page: the table of seven interventions and the pointer to the Content Match Story. Both move to page 2.

## Page 2: What We're Building (`platform.html`)

About 900 words, down from about 1,300. Order revised 2026-12-12 on the owner's direction: the page runs from design problem to design solution.

| Section | Question it answers |
|---|---|
| 1. Heading and status | What is this, and how far along is it? |
| 2. Interventions and cards | What must the design do? |
| 3. How a deal progresses | How does it do that? |
| 4. The headless system | What is it made of? |
| 5. The MarketForge recipe | How is one set up for a market? |
| 6. How far it has got | What has been checked? |
| 7. Where you come in | What can a reader do? |

1. **Heading and status.** "One design, set up again for each market." Under it, the status in one sentence: three of seven interventions built, one twin running, no marketplace with real participants yet.
2. **From the matrix to the cards.** Opens with the bridge from page 1: each resistance sets a requirement for the design. Then the seven interventions in a compact table: what each does, which resistances it is rated strongest against, and whether it is built. One line under it: the ratings are DeeperPoint's own, and no live market has tested them. A link opens the full Intervention Matrix of fourteen by seven, which is too large to sit on this page. The cards follow as the detail behind the table: each card takes one resistance, a row of the matrix, and explains what the design does against it. Lead-in: "Pick a resistance to see what the design does against it." The fourteen tiles from page 1 can be reused here as the way into the cards, with 6a beside Opacity.
3. **How a deal progresses.** The mechanism, from Concept Match Story to Deal Brief: a match is proposed as a story both sides can read, each round of answers improves it, and the result is a Deal Brief that the parties hand to their own lawyers, brokers or managers. Five steps of one or two lines each, and each step names the intervention at work in it, so the reader sees the seven as one mechanism. One paragraph on the Deal Brief: a handoff, with no contract in it. The detail stays on `how-it-works.html`, and this section links there.
4. **The headless system.** What runs underneath. One plain sentence on "headless": the engine has no screens of its own, and each market puts its own front end on it. Then four cards: the wiki engine, CommonContext, ClientSynth, Cosolvent, each with what it does and its licence in a few words. "Why MIT?" is cut to one or two sentences here, and the full argument moves to the Contribute page.
5. **The MarketForge recipe.** How the pieces are assembled and turned on for one market. Today's four steps with their hours and cost (is the market worth building for, write down what the market knows, build the twin, run the marketplace), plus one step that is missing: showing the twin to the people whose market it is.
6. **How far it has got.** The six tests as a row or a table: what each test asks, what is real in it, what it costs, where it stands. One line ties sections 5 and 6 together: a sponsor's path for one market is the same climb DeeperPoint is making for the whole design.
7. **Where you come in.** The deck's ask: name one thin market in your sector, and we will make a map and a story of it with you.

Changes from the live page: the engines move from the top to section 4, after the reader knows what they are for; the interventions table arrives from page 1 and opens the page; the cards block stays but becomes the second half of section 2; the open-source and "Why MIT" sections shrink into section 4.

## Home (`index.html`)

One new band after "What is DeeperPoint building?": **"How do you know it works?"** Two or three sentences and the six tests in a row, linking to section 6 of What We're Building. No other band changes.

## Keeping the site and the decks in step

The intervention status and the test status are already held in `DeeperPointComms/library/decks-shared.yaml`, which the decks read. The first version of these pages can copy the figures by hand, with a comment naming that file. A small script that writes the two tables from the file would be the later, safer version.

The headline hours and cost are repeated on four pages (`platform.html`, `cost-model.html`, `index.html`, `who-should-care.html`). The restructure does not change them.

## Open decisions

1. **Audience.** The decks are written for policy makers first. Home speaks to nine audiences. This outline assumes a general reader with a policy maker in mind. Is that right for these two pages?
2. **Where the six tests live.** This outline puts them at the end of What We're Building, with a band on Home. The alternative is a short page of their own.
3. **The page title.** Dropping "Market Physics" from the title of page 1 leaves the term in the white paper and the matrix only. Acceptable?
4. **The cards.** They sit under What We're Building in the menu (decision of 6 November). In this outline the fourteen tiles on page 1 and section 2 of page 2 both open them, so the menu position can stay as it is. Confirm, or move the card viewer under Why Markets Don't Form?
5. **`how-it-works.html`.** Keep it as the detailed page that section 4 links to, or fold it into What We're Building?
