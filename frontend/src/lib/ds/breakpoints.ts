// CSS custom properties can't be read inside @media queries, so the
// --breakpoint-* tokens from tokens.css are mirrored here for styled-components.
// Keep these in step with tokens.css.
export const breakpoint = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  xxl: "1536px",
} as const;

export const mediaUp = (bp: keyof typeof breakpoint) =>
  `@media (min-width: ${breakpoint[bp]})`;
