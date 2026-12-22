"use client";

import { use, useRef } from "react";
import styled from "styled-components";
import { useGetTradeQuery } from "@/lib/api/tradesApi";
import { TradeHeader, TradeDetails } from "@/components/TradeMetadata";
import { EmailsPanel } from "@/components/EmailsPanel";
import { NotesPanel } from "@/components/NotesPanel";
import { EmptyState, Loader, ScrollToTop, Tabs, TextLink } from "@/components/ui";
import { mediaUp } from "@/lib/ds/breakpoints";

// Width of the reference's detail drawer (--dw in reference.html). Not a token.
const SIDE_COLUMN = "340px";

// Narrow: one readable column, the drawer's content stacked.
// Wide: the thread gets the room; details sit beside it like the drawer does.
const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "details"
    "activity";
  max-width: var(--measure-wide);

  ${mediaUp("xl")} {
    grid-template-columns: minmax(0, 1fr) ${SIDE_COLUMN};
    grid-template-areas: "activity details";
    align-items: start;
    max-width: none;
  }
`;

const Details = styled.aside`
  grid-area: details;
  border-bottom: var(--border-width-hairline) solid var(--border-divider);

  ${mediaUp("xl")} {
    position: sticky;
    top: 0;
    border-bottom: 0;
    border-left: var(--border-width-hairline) solid var(--border-divider);
  }
`;

const Activity = styled.div`
  grid-area: activity;
  min-width: 0;
`;

const Status = styled.div`
  display: grid;
  justify-items: start;
  gap: var(--space-8);
  padding: var(--space-row-y);
`;

export default function TradeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const query = useGetTradeQuery(id);
  const backRef = useRef<HTMLAnchorElement>(null);

  if (query.isLoading) {
    return (
      <Status>
        <Loader>Loading trade…</Loader>
      </Status>
    );
  }

  if (query.isError || !query.data) {
    return (
      <Status>
        <EmptyState
          align="start"
          title="This trade couldn't be loaded"
          description="It may have been removed, or the API may be unavailable."
        />
        <TextLink href="/trades" $size="sm">
          Back to trades
        </TextLink>
      </Status>
    );
  }

  const trade = query.data;

  return (
    <div>
      <TradeHeader trade={trade} backRef={backRef} />
      <Body>
        <Details aria-label="Trade details">
          <TradeDetails trade={trade} />
        </Details>
        <Activity>
          <Tabs
            label="Trade activity"
            defaultKey="emails"
            items={[
              {
                key: "emails",
                label: "Email thread",
                count: trade.emails.length,
                countLabel: (n) => (n === 1 ? "1 email" : `${n} emails`),
                panel: <EmailsPanel emails={trade.emails} hideTitle />,
              },
              {
                key: "notes",
                label: "Notes",
                count: trade.notes.length,
                countLabel: (n) => (n === 1 ? "1 note" : `${n} notes`),
                panel: (
                  <NotesPanel
                    tradeId={trade.id}
                    status={trade.status}
                    notes={trade.notes}
                    hideTitle
                  />
                ),
              },
            ]}
          />
        </Activity>
      </Body>
      <ScrollToTop target={backRef} />
    </div>
  );
}
