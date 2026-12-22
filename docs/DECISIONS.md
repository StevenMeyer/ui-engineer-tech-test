# Decisions

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Use this document to log meaningful decisions. Short entries of a sentence or two are fine.

Explain what you chose, why, and what the downside is. Communicating design and technical trade-offs is a crucial part of our daily work.

Don't feel you have to include every minor decision.

---

## Part 2: Migration

Decisions you made while migrating the trade detail page: where you followed the reference, where you deviated, and why.

- The reference uses a drawer with a single-column layout. As this page is potentially much wider, I deviated from this layout and chose a responsive layout with one column on narrower screens and and extra column to hold trade details on wider screens. I did this to make better use of the extra screen space to show relevant information whilst scrolling through long lists
    - the trade-off is slightly more CSS to maintain
- I chose to keep emails and notes in separate tabs. This isn't specified in the reference, as these are in different places. I chose to separate them so that the screen is kept tidy
- I forced the messages to be in chronological order, as that is just sensible and also behaviour seen in the reference
    - the trade-off is more code in the component to sort the emails/notes
- Claude gave me cards based on an existing helper it found, but these didn't match the reference, so I forced a rewrite
- I made a choice on how to display missing metadata (maturity date, sent date) after making the cards machine-readable. It's not clear whether these cases would exist in reality, and I couldn't find an example in the reference material, so I decided to show "Maturity unknown" and hide the sent date
    - this and the accessible mark-up does have a trade-off: the components are a little more difficult to read for engineers. The upside for users is worth it, in my opinion
- An error state was added to the detail page. Unhappy paths form part of my initial fact-finding, so would be documented. They weren't, here. Claude actually came up with this during planning, in this case
- I replaced the existing spinner with a loading component, since the spinner didn't exist in the design system and used the old theme. There was a loader in the reference, so I used that. As a continuous-motion element, I told Claude to include a reduced-motion version, too.
    - a potential trade-off is that, now this component contains a text label, it takes up more space so is only sensible where there is room for one
- I changed the `formatNotional` utility function signature. It used to be one function call with two parameters. I changed it to a curried function. I did this as there could be many cases where one currency is used in many places. A curried function could be created once per currency and reused for different amounts. Whilst this isn't relevant just yet, it could be in the future

## Gaps and problems in the system

Where the page needed something the system doesn't cover, or a token or component looked wrong. For each: what the page needed, what the system offers, what you did, and what you would propose. If you already covered it in `AUDIT.md`, point to it rather than repeating it.

- there are gaps in the tokens:
    - the loading shimmer references an undefined variable `--loader-sweep`. I added a local `--loader-sweep-local` to avoid a clash if the variable is introduced at a later date. I propose adding `--loader-sweep` to the token source
    - when making the extra info panel for wide screens, I found no token for panel or drawer width. The reference creates its own variable to set `--dw: 340px`. Claude caught this one and created a constant in the page.tsx. I propose adding a layout token like `--size-drawer`.
    - the responsive layout needs a breakpoint to switch from one column to two. The system offers `--breakpoint-*` variables, but these can't be used inside `@media` queries, yet. Claude created a file which copies these breakpoint values and exports a function to create media queries from them. This output can be used in the styled component. This introduces extra maintenance if the tokens change, so I propose having the token build step also generate the TS breakpoint export, so that they aren't copied manually 

## Other things I noticed

Behavioural bugs or anything else outside the migration that you spotted but didn't fix, and how much each matters.

-

## Part 3: Finesse

What you changed, why it was worth the time, and how you checked it (tools, measurements, devices).

- added a link to the top which appears when the "back to trades" link is not visible on the screen. The intention is to make it easier to jump back to the "back" link in long threads or, on narrow viewports, to see the details. When it is clicked, the focus passes to the back link, rather than being given to the body element. When not visible it cannot receive focus, so it won't announce itself to accessibility tools. It's a relatively small flair, but is an example of wanting to make user journeys as painless as possible

## Next

What you would do with more time.

- I would like to have handle very large datasets, either the trades table or a very long email thread. This could show how I handle large DOM trees and data collections/objects and the performance tricks that come with it
