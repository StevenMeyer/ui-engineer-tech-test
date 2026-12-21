# Audit

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Part 1: your review of the trades list migration (`/trades`) against the design reference.

## 1a. Component review

The page title, status filter, trades table, status badges and base styles. Write it the way you'd leave comments on a pull request, in your own words. For each issue, it helps to cover:

- where it is
- what you expected from the system, and what the build does instead
- how you found it, if it wasn't on the static screen
- how much it matters: would you block the merge, ticket it as a follow-up, or call it a nit?
- what you did about it: fixed it, deferred it, or would raise it with design

Quote values where you can (px, hex, token names, ms). Group and order the issues however makes sense to you. A few sentences each is plenty.

> I didn't use AI for the code review. Ideas, opinions and code examples are my own.
   
### `src/app/trades/[id]/page.tsx`
#### The title looks small on the rendered page. There isn't really a good reference besides the "Good morning, Elena Varga" which uses `font-size: var(--text-title)`. The trade page title's `line-height` and `font-weight` are using `--text-title-*` vars, so this may be an oversight.
- found on the rendered screen, inspected the element to find variable and read code
- For small changes like this, I would use the "Suggest a change" feature to show the simple change, then the author could do one of:
  - accept the change. This would make me a co-author. If there are PR policies such as "2 approvals (not from authors) required to merge a PR" then this would not be a good choice;
  - make the change themselves;
  - ignore it, and document on this PR comment that the font size is intentional
- Priority: if it feels very different from other pages and the engineer isn't absolutely rushed, I'd suggest fixing this now, before merging, as the time required to make this change is considerably less than the time required to make and manage a new ticket and PR.
- As a new engineer, I would raise the sizing with design, since I can't find enough quality references. As a seasoned engineer I would be confident in the look and feel enough to make a decision.
- fixed for this test

#### Filter has more padding than the reference. The filter container has 16px (`--space-16`) bottom padding whereas the reference (such as Lattice workflow) has just 8px (`--space-8`).
- found on the rendered screen, checked in the code
- probably not a blocker, but again small enough that making a new ticket would be more work than a fix
- fixed for this test

#### `TableSkeleton` is not clear to accessibility tools. It presents 8 empty `div`s with no context. Consider adding `aria-hidden=true` to `TableSkeleton` and an accessible, visually hidden, description in `TradesPage` (outside the `<Suspense>` component)
- found by reading the component code
- how much it matters depends on the project's importance for accessibility concerns. The component works without it

#### Nit: `counts` is reducing an array to a single value, so _should_ use an array reduce. It could be a descriptively-named hook to remove the mostly-boilerplate code from the component code. These are completely optional.
```typescript
const counts = useMemo((): Record<TradeStatus, number> => {
  return trades.reduce((acc, { status }) => {
    acc[status] += 1;
    return acc;
  }, {
    dispute: 0,
    submitted: 0,
    confirmed: 0,
    deleted: 0,
    error: 0,
    });
}, [trades]);
```
- found from looking in the component code and noticing a looping structure
- not necessary to change at all, really; the nittiest of nitpicks, only really worth considering if making the other changes at the same time

#### Nit: `setStatuses` function could use `URLSearchParams` constructor's `options` parameter to set the statuses
```typescript
function getRouterHrefForStatus(statuses: TradeStatus[]): string {
  const path = "/trades";
  if (statuses.length === 0) { // with something like || statuses.includes('ALL') if adding "All statuses" filter
    return path;
  }
  const params = new URLSearchParams(
          statuses.map((status) => ["status", status])
  );
  return `${path}?${params}`;
}
```

#### Nit: nested ternary in `TradesPageInner`'s render function :sob:. I'd rather see this flattened with `if` or `switch`. I'd much rather see this with Suspense and ErrorBoundary, but RTK doesn't quite seem to be there, yet.
- found from looking in the component code
- severity depends on our code styling rules

### `src/components/ui/Badge.tsx`
#### The badge radius doesn't match the reference design. It should use `--radius-small` instead of `--radius-pill`.
- Expected a squarer border, rather than a lozenge
- Found on the rendered screen, comparing to the reference material
- As a look-and-feel issue it is minor. It is also a very quick fix: it would take more time to write the ticket than to fix, unless the dev were really busy
- fixed for this test

#### Nit: The `font-variant-numeric: tabular-nums` rule could use some documentation. This is a little-used rule and changing it doesn't yield huge visual differences, so a new or junior dev could easily change it without due process.
- Found by reading the component code

### `src/components/StatusFilter.tsx`
#### Filter button font size and line height are too large. The reference filters are 12px and 16px respectively and use `--text-meta-*` properties, this is 14px and 20px using `--text-control-*` properties. It makes the filter control taller than the reference material, too, due to the line-height and `--space-2` padding.
- Found in the static screen render and the styled component's CSS
- Expected a smaller (height) control
- Severity is low, but a small fix such as this is faster to change now rather compared to making a ticket and future PR. I'd encourage it to be addressed now, especially if the other changes are being made in this review
- fixed for this test

#### Use a more descriptive variable name than `s` in functions in this file. This variable is used in a few different places, so should be descriptive, such as `status`.
- found by reading the component code
- this is lazy coding; the short name provides no benefit and increases cognitive load
- I'd normally push back early on things like this, unless there is general dev consensus for this style already
- fixed for this test

#### This control should have more accessibility features. Consider adding `aria-controls` to each button (`Segment`). The component would need to be given the `TradesTable`'s `id` to populate this attribute. To announce when the table changes, add an accessible, but visually hidden, polite live region with the `role="status"` stating the count of filtered trades. Expected keyboard controls are missing: tab should pass focus to the control and arrow keys move between buttons. Well done for adding `aria-pressed` and `role="group"`.
- found by reading the component's code
- priority/severity depends on the company's appetite for accessibility. This is a more complex change than some of the other accessibility changes I've proposed, as it involves editing another component and making more changes to the JSX render, so would be eligible for making another ticket, depending on our workload / rush.

#### Nit: The `toggle` function iterates through the `selected` array twice. We could do it once or, better, use a record like `Record<TradeStatus, boolean>` rather than an array (even instead of `ALL_STATUSES`). It would mean changing the `setStatuses` function in `TradesPageInner`, however.
```typescript
interface StatusFilterProps {
  selected: Record<TradeStatus, boolean>;
  counts: Record<TradeStatus, number>; // these could be merged!
  onChange(next: Record<TradeStatus, boolean>): void;
}

export function StatusFilter({
  selected,
  counts,
  onChange,
}: StatusFilterProps) {
  const toggle = (status: TradeStatus): void => {
    onChange({
      ...selected,
      [status]: !selected[status],
    });
  };

  return (
    <Track role="group" aria-label="Filter by status">
      {Object.entries(selected).map(([status, active]) => {
        return (
          <Segment
            key={status}
            type="button"
            $active={active}
            aria-pressed={active}
            onClick={() => toggle(status as TradeStatus)}
          >
            <span>{status}</span>
            <span className="count">{counts[status as TradeStatus] ?? 0}</span>
          </Segment>
        );
      })}
    </Track>
);
```
- found by reading the component's code.
- very much optional; it's just a coding style, although it removed some array walking and manipulation and removes the `ALL_STATUSES` array.

#### Thought: do the CSS transitions still trigger when the DOM elements are recreated in the render? My VM for this challenge is too laggy to reliably notice.
- occurred to me whilst reading the component's styled CSS
- low priority

#### Thought: the filter buttons show how many trades there are with that status. Should we really be setting these numbers to zero when a different filter is active? It is inconsistent with the state where no filters are active and hides how many results there are.
- spotted whilst reviewing the rendered output
- something to discuss with design, though probably not a blocker

### `src/components/TradesTable.tsx`
#### The look and feel of this table does not match the reference material. The heading background colour is grey (`--bg-subtle`) when it should be white (`--bg-default`). The row background transition is much slower (`300ms`* vs `--duration-quick` (110ms)). The spacing is different: these rows are 48px tall (`--row-tall`) vs 40px (`--row-lg`). Please check the styling as there may be more (heading row font colour, cursor, link colour, for example). * remove this hard-coded transition value, use a variable instead.
- found by viewing the static render
- in a real review on GH these would be bulleted; in this MD file I used a heading for the review text, so I can't include a bullet point
- this is quite different in L&F from the reference, so I'd be raising this and probably blocking the merge whilst we discuss it
- fixed many for this test

#### The reference formats the notional value as right-aligned `N,NNN GBP` rather than left-aligned `£N,NNN`.
- spotted when looking at the rendered output, checked against the reference output
- I'd recommend fixing this one, as it is easier to scan when the amounts are in the same format, rather than having symbols in different places
- fixed in this test

#### Thought: we are using `formatNotional` quite a lot, and potentially many more if this table is large. Is it worth changing it to use currying (`formatNotional(currency)(amount)`). That way we could, in future, easily memoize the NumberFormat instance for each currency.
```typescript jsx
export function formatNotional(currency: string, locale = "en-US"): (amount: number) => string {
  const numberFormatter = ((): Pick<Intl.NumberFormat, 'format'> => {
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      });
    } catch (_) {
      // TODO: log this RangeError or TypeError
      return {
        format(amount: number): string {
          return `${currency} ${amount.toLocaleString(locale)}`;
        }
      };
    }
  })();

  return numberFormatter.format.bind(numberFormatter);
}

// in TradesTable
<td>{formatNotional(trade.currency_code)(trade.notional_amount)}</td>
```
- I implemented something like this for this test

#### The table lacks expected keyboard navigation controls. Tab should highlight the first row (the link), then arrow keys navigate between rows. Tab and Shift+Tab should not navigate rows, but move to the next/previous focusable control (which is not in the tbody).
- found by trying the keyboard in the render, but also from spotting `tabindex=-1"` in the reference table
- priority depends on the companies opinion on accessibility.

#### The table lacks the column resizing option (hovering over the column edges) of the Arch reference. Was this in scope for this work?
- found by looking at the reference render and the project render
- This is a bigger feature than most other requests in this review, so I'd be looking to ticket this work and have a check with design and the PM/PO whether this feature was expected at this time

#### The status badges are transparent and outlined in the reference material, rather than coloured. Does the current Badge implementation support an outlined variant?
- spotted by looking at the rendered output and comparing to the reference
- low priority, but medium effort; I'd check with the designs before making a decision

### Base styles and other remarks
- There are some other styling mismatches such as
  - Page background colour is grey (`--bg-subtle`) wheras Arch is white (`--bg-default`?)
  - mostly sizing (font size, padding) which are mostly covered in the appropriate reviews
  - there are additional styles in the table, but I don't know what their logic is (such as date colours). I'd gather the Figma docs and perhaps a designer to check, and seek to have a quick catch-up with the engineer to get aligned on the styling

## 1b. Closing the gap

> A few paragraphs: what you'd change next to make the page feel like it belongs in Arch, in what order and why, what's missing from the system to get there, and what you'd ask design before starting.

Much of what is missing is look & feel (styling) issues and accessibility issues. I'd be looking to get the styling issues fixed first, so that it looks like it belongs in the Arch app when it merges. The visuals are one of the first things users will notice (after loading/responsive time).

I'd be checking with the Figma / design about some of the differences to make sure that changes are needed, either to the designs or, more likely, to the code.

The accessibility changes largely depend on the company's appetite for accessibility and the clients' requirements. Ideally, we'd address them straight away, but it may not need to stand in the way of releasing _something_ to the clients sooner.


## The system itself

Anything where the system looks wrong, inconsistent, or says nothing about something the product needs.

- there are some potential accessibility concerns, such as poor contrast of light grey text on white backgrounds (message date, for example)
- tabbing through the page eventually gives focus to a button named "CLOSE" which isn't visible. I didn't investigate this, though, so it could be unrelated to the app, such as the Next.js dev button or similar
