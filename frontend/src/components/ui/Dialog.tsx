"use client";

import styled from "styled-components";
import type { ReactNode } from "react";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: var(--state-scrim);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-16);
  z-index: var(--layer-modal);
`;

const Box = styled.div`
  background: var(--bg-raised);
  border-radius: var(--radius-surface);
  box-shadow: var(--elevation-high);
  overflow: hidden;
  width: 100%;
  max-width: 560px;
`;

const Header = styled.header`
  padding: var(--space-row-y);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
  font-size: var(--text-heading);
  line-height: var(--text-heading-line-height);
  font-weight: var(--text-heading-weight);
`;

const Body = styled.div`
  padding: var(--space-row-y);
`;

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Dialog({ open, onClose, title, children }: DialogProps) {
  if (!open) return null;
  return (
    <Overlay onClick={onClose}>
      <Box role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        {title ? <Header>{title}</Header> : null}
        <Body>{children}</Body>
      </Box>
    </Overlay>
  );
}
