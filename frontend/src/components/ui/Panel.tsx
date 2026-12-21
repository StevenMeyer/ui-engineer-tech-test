"use client";

import styled from "styled-components";
import type { ReactNode } from "react";
import { VisuallyHidden } from "./VisuallyHidden";

// The reference's `.drawer-module`: a flat section separated from its
// neighbours by a hairline, headed by a caption rather than a card title.
export const ModuleRoot = styled.section`
  padding: var(--space-row-y);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);

  &:last-child {
    border-bottom: 0;
  }
`;

export const ModuleCaption = styled.h2`
  margin: 0 0 var(--space-stack-tight);
  color: var(--fg-tertiary);
  font-size: var(--text-caption);
  line-height: var(--text-caption-line-height);
  letter-spacing: var(--text-caption-tracking);
  font-weight: var(--text-caption-weight);
  text-transform: var(--text-caption-transform);
`;

export const ModuleBody = styled.div`
  display: grid;
  gap: var(--space-stack-tight);
  min-width: 0;
`;

interface PanelProps {
  title: string;
  count?: number;
  /** Drop the caption when something else (e.g. a tab) already labels the section. */
  hideTitle?: boolean;
  children: ReactNode;
}

export function Panel({ title, count, hideTitle, children }: PanelProps) {
  return (
    <ModuleRoot>
      {hideTitle ? null : (
        <ModuleCaption>
          {title}
          {count === undefined ? null : (
            <>
              <span aria-hidden="true"> · </span>
              <VisuallyHidden>, </VisuallyHidden>
              {count}
            </>
          )}
        </ModuleCaption>
      )}
      <ModuleBody>{children}</ModuleBody>
    </ModuleRoot>
  );
}
