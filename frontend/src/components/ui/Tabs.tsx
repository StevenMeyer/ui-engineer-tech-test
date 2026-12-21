"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styled from "styled-components";
import { VisuallyHidden } from "./VisuallyHidden";

// The reference's `.tab-list[data-kind="bar"]` / `.tab`, with WAI-ARIA tabs
// behaviour: roving tabindex, arrow/Home/End keys, automatic activation.

const List = styled.div`
  display: flex;
  gap: var(--space-16);
  padding: var(--space-8) var(--space-row-y) 0;
  background: var(--bg-default);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

const Tab = styled.button`
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  height: var(--control-md-height);
  padding: var(--space-6) 0;
  border: 0;
  border-bottom: var(--border-width-rule) solid transparent;
  background: none;
  color: var(--fg-secondary);
  font-family: inherit;
  font-size: var(--text-heading);
  line-height: var(--text-heading-line-height);
  font-weight: var(--text-heading-weight);
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  --tint: transparent;

  &::after {
    content: "";
    position: absolute;
    inset: 0 calc(-1 * var(--space-4)) var(--space-2);
    z-index: -1;
    border-radius: var(--radius-mark);
    background: var(--tint);
    pointer-events: none;
    transition: background var(--duration-quick) var(--easing-standard);
  }

  &:hover {
    --tint: var(--state-hover);
  }

  &:active,
  &:focus-visible {
    --tint: var(--state-press);
  }

  &[aria-selected="true"] {
    color: var(--fg-default);
    border-bottom-color: var(--brand-fill);
  }

  &[aria-selected="true"]:hover {
    --tint: transparent;
  }
`;

const Count = styled.span`
  color: var(--fg-tertiary);
`;

export interface TabItem {
  key: string;
  label: string;
  count?: number;
  /** What the count counts, for screen readers, e.g. n => `${n} notes`. */
  countLabel?: (count: number) => string;
  panel: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  label: string;
  defaultKey?: string;
}

export function Tabs({ items, label, defaultKey }: TabsProps) {
  const baseId = useId();
  const [selected, setSelected] = useState(defaultKey ?? items[0]?.key);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabId = (key: string) => `${baseId}-tab-${key}`;
  const panelId = (key: string) => `${baseId}-panel-${key}`;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = items.findIndex((t) => t.key === selected);
    let next: number;
    switch (e.key) {
      case "ArrowRight":
        next = (current + 1) % items.length;
        break;
      case "ArrowLeft":
        next = (current - 1 + items.length) % items.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    setSelected(items[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <List role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((t, i) => {
          const isSelected = t.key === selected;
          return (
            <Tab
              key={t.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(t.key)}
              aria-selected={isSelected}
              aria-controls={panelId(t.key)}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(t.key)}
            >
              {t.label}
              {t.count === undefined ? null : t.countLabel ? (
                <>
                  <Count aria-hidden="true">{t.count}</Count>
                  <VisuallyHidden>, {t.countLabel(t.count)}</VisuallyHidden>
                </>
              ) : (
                <Count>{t.count}</Count>
              )}
            </Tab>
          );
        })}
      </List>
      {items.map((t) => (
        // Panels stay mounted so in-progress input (e.g. a note draft) and
        // scroll position survive switching tabs.
        <div
          key={t.key}
          role="tabpanel"
          id={panelId(t.key)}
          aria-labelledby={tabId(t.key)}
          hidden={t.key !== selected}
        >
          {t.panel}
        </div>
      ))}
    </div>
  );
}
