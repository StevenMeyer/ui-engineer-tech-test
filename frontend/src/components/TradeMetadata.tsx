"use client";

import type { Ref } from "react";
import styled from "styled-components";
import {
  Badge,
  FactsList,
  Panel,
  TextLink,
  VisuallyHidden,
  statusTone,
} from "./ui";
import { formatDate, formatNotional } from "@/lib/format";
import type { TradeDetail } from "@/lib/schemas";

// The reference's `.page-head[data-size="drawer"]`.
const Head = styled.header`
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

const Row = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-stack-tight);
  padding: var(--space-row-y);
  min-width: 0;
`;

const Main = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const Back = styled(TextLink)`
  align-self: flex-start;
  margin-bottom: var(--space-4);
`;

const Caption = styled.p`
  margin: 0;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;

const Heading = styled.h1`
  margin: 0;
  color: var(--fg-default);
  font-size: var(--text-heading-lg);
  line-height: var(--text-heading-lg-line-height);
  font-weight: var(--text-heading-lg-weight);
  letter-spacing: var(--text-heading-lg-tracking);
`;

const Meta = styled.p`
  margin: var(--space-4) 0 0;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
`;

const Sep = styled.span`
  margin: 0 var(--space-4);
  color: var(--fg-tertiary);
`;

const End = styled.div`
  flex: 0 0 auto;
  display: flex;
  align-items: flex-start;
  gap: var(--space-8);
`;

export function TradeHeader({
  trade,
  backRef,
}: {
  trade: TradeDetail;
  backRef?: Ref<HTMLAnchorElement>;
}) {
  return (
    <Head>
      <Row>
        <Main>
          <Back ref={backRef} href="/trades" $size="sm">
            <span aria-hidden="true">←</span> Back to trades
          </Back>
          <Caption>
            <VisuallyHidden>Trade ID </VisuallyHidden>
            {trade.trade_id}
          </Caption>
          <Heading>{trade.counterparty_name}</Heading>
          <Meta>
            {trade.product_type}
            <Sep aria-hidden="true">·</Sep>
            Traded {formatDate(trade.trade_date)}
          </Meta>
        </Main>
        <End>
          <Badge $tone={statusTone(trade.status)}>
            <VisuallyHidden>Status: </VisuallyHidden>
            {trade.status}
          </Badge>
        </End>
      </Row>
    </Head>
  );
}

export function TradeDetails({ trade }: { trade: TradeDetail }) {
  return (
    <Panel title="Details">
      <FactsList
        facts={[
          { label: "Product", value: trade.product_type },
          {
            label: "Notional",
            value: formatNotional(trade.currency_code)(trade.notional_amount),
            tabular: true,
          },
          { label: "Trade date", value: formatDate(trade.trade_date), tabular: true },
          trade.maturity_date
            ? { label: "Maturity", value: formatDate(trade.maturity_date), tabular: true }
            : { label: "Maturity", value: "Unknown", muted: true },
        ]}
      />
    </Panel>
  );
}
