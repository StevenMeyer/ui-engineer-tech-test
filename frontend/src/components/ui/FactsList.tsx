"use client";

import styled from "styled-components";
import type { ReactNode } from "react";

// The reference's `.facts-list`: label/value pairs in a two-column grid.
const List = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-4) var(--space-row-y);
  margin: 0;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);

  > div {
    display: contents;
  }

  dt {
    color: var(--fg-tertiary);
    font-size: var(--text-label);
    line-height: var(--text-label-line-height);
    font-weight: var(--text-label-weight);
  }

  dd {
    margin: 0;
    color: var(--fg-default);
    overflow-wrap: anywhere;
  }

  dd[data-tabular] {
    font-variant-numeric: tabular-nums;
  }

  /* An absent value written as a word, like the reference's "Unassigned". */
  dd[data-muted] {
    color: var(--fg-tertiary);
  }
`;

export interface Fact {
  label: string;
  value: ReactNode;
  tabular?: boolean;
  /** De-emphasise the value, e.g. a placeholder for missing data. */
  muted?: boolean;
}

export function FactsList({ facts }: { facts: Fact[] }) {
  return (
    <List>
      {facts.map(({ label, value, tabular, muted }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd
            data-tabular={tabular ? "" : undefined}
            data-muted={muted ? "" : undefined}
          >
            {value}
          </dd>
        </div>
      ))}
    </List>
  );
}
