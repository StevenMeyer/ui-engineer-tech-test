"use client";

import styled from "styled-components";

// The reference's `.field-box.text-area`.
export const TextArea = styled.textarea`
  display: block;
  width: 100%;
  min-height: calc(var(--text-control-line-height) * 3 + var(--space-8) * 2);
  padding: var(--space-8);
  border: var(--border-width-hairline) solid var(--border-control);
  border-radius: var(--radius-control);
  background: var(--bg-default);
  color: var(--fg-default);
  font-family: inherit;
  font-size: var(--text-control);
  line-height: var(--text-control-line-height);
  font-weight: var(--text-control-weight);
  resize: vertical;
  transition: box-shadow var(--duration-quick) var(--easing-standard);

  &::placeholder {
    color: var(--fg-placeholder);
  }

  &:hover,
  &:focus {
    border-color: var(--border-strong);
  }

  &[aria-invalid="true"] {
    border-color: var(--status-danger-border);
  }

  &:disabled {
    opacity: var(--state-disabled-opacity);
  }
`;

export const FieldLabel = styled.label`
  color: var(--fg-tertiary);
  font-size: var(--text-label);
  line-height: var(--text-label-line-height);
  font-weight: var(--text-label-weight);
`;

export const FieldStatus = styled.p<{ $tone?: "danger" }>`
  margin: 0;
  color: ${({ $tone }) =>
    $tone === "danger" ? "var(--status-danger-fg)" : "var(--fg-tertiary)"};
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
`;
