"use client";

import Link from "next/link";
import styled from "styled-components";

// The reference's `.link` (sm size).
export const TextLink = styled(Link)<{ $size?: "sm" | "md" }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  color: var(--fg-link);
  text-decoration: none;
  font-size: ${({ $size }) =>
    $size === "sm" ? "var(--text-meta)" : "var(--text-body)"};
  line-height: ${({ $size }) =>
    $size === "sm"
      ? "var(--text-meta-line-height)"
      : "var(--text-body-line-height)"};
  font-weight: ${({ $size }) =>
    $size === "sm" ? "var(--text-meta-weight)" : "var(--text-body-weight)"};

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    text-decoration: underline;
    background: var(--state-press);
    border-radius: var(--radius-mark);
  }
`;
