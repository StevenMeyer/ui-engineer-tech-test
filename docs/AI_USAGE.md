# AI usage

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

This is a key part of the submission that we read closely. Remember ...

> **We are not testing whether you used AI. We are testing how you directed it.**

Keep each bullet specific. "I used Cursor for 40% of the code" is not useful. "I asked Cursor to migrate the emails panel; it matched the colours but hard-coded the spacing; I swapped in the spacing tokens and measured the result against the reference in DevTools" is.

AI tools can't see what you see. Tell us how you checked their visual claims: DevTools measurements, screenshots side by side with the reference, the Performance panel.

## Delegated

What I delegated and gave to AI to implement wholesale, and how I checked the result. 1–2 sentences each.

- started by checking in with Claude's `/plan` mode that I was looking at the correct artifacts and comparing the correct pages/components before starting any major work. It gave me a reworded version of `BRIEF.md`'s "Where to look for the reference" table but, helpfully, provided instructions to interact with the UI to see these sections. That was very helpful for a new codebase.
- I allowed Claude to produce a plan to tackle the migration, telling it to pay attention to the viewport and size difference between the reference drawer and the Blotter page. It had two questions for me about the layout, covered in more detail in DECISIONS.md:
    - it noticed that the reference draw is a single column whereas the existing behaviour is a single column. Should it use one or two columns? I suggested to be responsive, instead: use the extra horizontal space to show relevant information
    - Emails in the reference in a tab in the drawer. Should it be in a tab or a long layout with the notes? I chose tabs to limit scrolling
- I allowed Claude to go ahead and rewrite the primitives and small composites to use the new design tokens (CSS variables). These are difficult to validate for every change. Viewing the rendered output appears to look good, and the TradesTable changes from the code review still looks as it should
- Claude was allowed to make a first pass at creating the system we had planned. This VM does not have Chrome for visual checks, so I had to visually inspect the output. It was pretty good for a first go, but I could see some changes would have to be made where the style isn't quite right. It fixed some bugs with failed trade (loading), but left a bunch of bugs for me to review later
- I noticed that the email and note cards were not marked up for a computer to read (accessbility tech), so I told Claude to add markup to make the cards machine-readable, adding accessible descriptions, semantics, and hiding presentation where appropriate. It added tests to check the labels, which is nice

## Overrode (this is important to us)

Where I rejected or reworked AI output. For each: include what it suggested, what I did instead, and why. Be specific: values beat adjectives. Include any time it said something matched the reference and it didn't.

- Claude recommended using one column. It gave the option of two, but I made a third decision: to use a responsive design so that wide desktops could have more information visible on the screen. The useful trade details could remain on the screen whilst the email/notes trails are scrolled through
- Claude used a card with a single grey border on the left. It claimed to have found this in a helper. I told it to use a complete, rounded border to match the reference
- In fixing the previous, Claude correctly noticed that the API order isn't guaranteed, so it found the latest message and added a new "Latest" badge. I told it to order the messages, instead of showing them out of order. Out-of-order messages with one message having a "Latest" badge was hard to follow. It also removed the badge
- The map creating email components was building single-value arrays and spreading them. I told it to just use the value, like I would in a human code review
- After an accessibilty tune-up, Claude left in some data such as "Maturity: —", which isn't good data and could be read aloud as "em dash" or skipped. However, Claude correctly noted that it doesn't know what a lack of data means, so what should it put here instead? I chose "Maturity unknown" and to omit "Sent" in the (strange) case it is missing or malformed
 
## Misled

Where AI led me down a wrong path before I caught it, for example a token that doesn't exist in `tokens.css`, a match it claimed without rendering anything, or a library the brief rules out. How I noticed. Roughly what it cost me in terms of time.

-

## Next time

Things I'd do differently on my next AI-assisted task, based on what I've learned from working on this test.

- for a new (to me) codebase, smaller design-change increments would give me more confidence in the reviewable output, rather than letting Claude make and implement a big plan. I read the plan and am very confident in the planned work, but big reviews are still raising flags in my mind from 15 years of habits
