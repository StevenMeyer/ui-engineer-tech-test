"use client";

import { useEffect, useState, type RefObject } from "react";
import styled from "styled-components";
import { Button } from "./Button";
import { VisuallyHidden } from "./VisuallyHidden";

// Sits at the end of the page and sticks to the bottom of the viewport. It's
// in normal flow, so while the link is shown its height is the bottom padding
// that keeps the link from covering the last of the content. While hidden it
// takes up no space. The link is positioned inside it, so the space switching
// at once doesn't move the link while it fades.
const Bar = styled.div`
  position: sticky;
  bottom: 0;
  /* Above page content, below the assistant drawer (z-index 40). */
  z-index: var(--layer-raised);
  height: 0;
  pointer-events: none;

  &[data-shown] {
    height: calc(var(--control-sm-height) + 2 * var(--space-row-y));
  }
`;

// Hidden: faded out, nudged down and, once the fade has finished, made
// visibility: hidden so it can't be focused or clicked. The durations come
// from tokens, which tokens.css sets to 0ms under prefers-reduced-motion.
const TopLink = styled(Button)`
  position: absolute;
  right: var(--space-row-y);
  bottom: var(--space-row-y);
  text-decoration: none;
  box-shadow: var(--elevation-mid);
  opacity: 0;
  transform: translateY(var(--space-8));
  visibility: hidden;
  transition:
    opacity var(--duration-moderate) var(--easing-exit),
    transform var(--duration-moderate) var(--easing-exit),
    visibility 0s linear var(--duration-moderate);

  [data-shown] > & {
    pointer-events: auto;
    opacity: 1;
    transform: none;
    visibility: visible;
    transition:
      opacity var(--duration-moderate) var(--easing-entrance),
      transform var(--duration-moderate) var(--easing-entrance),
      visibility 0s;
  }

  /* No movement for reduced motion, even if the duration tokens change. */
  @media (prefers-reduced-motion: reduce) {
    transform: none;
    transition: none;
  }
`;

/**
 * Shows a "Top" link once `target` (e.g. the page's back link) has scrolled out
 * of view. It scrolls back to the top of the page and moves focus to `target`,
 * so keyboard focus isn't lost when the link hides itself again.
 */
export function ScrollToTop({
  target,
}: {
  target: RefObject<HTMLElement | null>;
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = target.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) =>
      setShown(!entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const onClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    target.current?.focus({ preventScroll: true });
  };

  return (
    <Bar data-shown={shown || undefined} aria-hidden={!shown || undefined} inert={!shown}>
      {/* "#top" scrolls to the top of the document even without JS. */}
      <TopLink as="a" href="#top" onClick={onClick} $variant="secondary" $size="sm">
        <span aria-hidden="true">↑</span> Top
        <VisuallyHidden> of page</VisuallyHidden>
      </TopLink>
    </Bar>
  );
}
