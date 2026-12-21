"use client";

import styled, { css } from "styled-components";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

interface StyleProps {
  $variant?: Variant;
  $size?: Size;
}

// Mirrors the reference's `.button[data-tone][data-color]` recipes. Hover and
// press are a tint layered on top (::after), not a colour swap, so every
// variant gets the same state model.
const variantStyles = {
  primary: css`
    --tint-hover: var(--state-hover-on-fill);
    --tint-press: var(--state-press-on-fill);
    border-color: var(--brand-control);
    background: var(--brand-control);
    color: var(--brand-on-control);

    &::after {
      inset: calc(-1 * var(--border-width-hairline));
    }
  `,
  secondary: css``,
  ghost: css`
    --tint-hover: var(--state-ghost-hover);
    --tint-press: var(--state-ghost-press);
    border-color: transparent;
    background: none;
    color: var(--fg-secondary);
  `,
  danger: css`
    --tint-hover: var(--state-hover-on-fill);
    --tint-press: var(--state-press-on-fill);
    border-color: var(--status-danger-fill-strong);
    background: var(--status-danger-fill-strong);
    color: var(--status-danger-on-fill);

    &::after {
      inset: calc(-1 * var(--border-width-hairline));
    }
  `,
};

const sizeStyles = {
  sm: css`
    height: var(--control-sm-height);
    padding: 0 var(--space-8);
    border-radius: var(--radius-small);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  `,
  md: css`
    height: var(--control-md-height);
    padding: 0 var(--space-12);
    border-radius: var(--radius-control);
    font-size: var(--text-control);
    line-height: var(--text-control-line-height);
    font-weight: var(--text-control-weight);
  `,
};

export const Button = styled.button.attrs<StyleProps>(({ type }) => ({
  type: type ?? "button",
}))<StyleProps>`
  --tint-hover: var(--state-hover);
  --tint-press: var(--state-press);
  --tint: transparent;

  position: relative;
  isolation: isolate;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  border: var(--border-width-hairline) solid var(--border-default);
  background: var(--bg-default);
  color: var(--fg-default);
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: var(--tint);
    pointer-events: none;
    transition: background var(--duration-quick) var(--easing-standard);
  }

  &:hover {
    --tint: var(--tint-hover);
  }

  &:active,
  &:focus-visible {
    --tint: var(--tint-press);
  }

  &:disabled {
    --tint: transparent;
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }

  ${({ $size = "md" }) => sizeStyles[$size]}
  ${({ $variant = "primary" }) => variantStyles[$variant]}
`;
