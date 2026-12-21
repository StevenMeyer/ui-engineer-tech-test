"use client";

import styled, { keyframes } from "styled-components";

// The system has no spinner. Its loading pattern is the reference's
// `.loader`: the loading label itself, with a light sweep across the text.
const sweep = keyframes`
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
`;

export const Loader = styled.span.attrs({ role: "status" })<{
  $size?: "sm" | "md";
}>`
  /* tokens.css has no --loader-sweep; this is the reference's value. */
  --loader-sweep-local: calc(3 * var(--duration-slowest));

  display: inline-block;
  max-width: 100%;
  color: var(--fg-tertiary);
  font-size: ${({ $size }) =>
    $size === "sm" ? "var(--text-meta)" : "var(--text-body)"};
  line-height: ${({ $size }) =>
    $size === "sm"
      ? "var(--text-meta-line-height)"
      : "var(--text-body-line-height)"};
  font-weight: ${({ $size }) =>
    $size === "sm" ? "var(--text-meta-weight)" : "var(--text-body-weight)"};
  background-image: linear-gradient(
    90deg,
    currentColor 0%,
    currentColor 40%,
    var(--fg-placeholder) 50%,
    currentColor 60%,
    currentColor 100%
  );
  background-size: 250% 100%;
  background-position: 100% 0;
  background-repeat: no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${sweep} var(--loader-sweep-local) var(--easing-standard) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    background-image: none;
    -webkit-text-fill-color: currentColor;
  }
`;

/** @deprecated Use `Loader` with a text label. Kept so existing imports build. */
export const Spinner = Loader;
