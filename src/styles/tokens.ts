/** JS mirror of `tokens.css`. Keep values in sync. */

export const colors = {
  orange: "#fd6732",
  orangeDeep: "#e55a2b",
  cream: "#f5f1e8",
  creamWarm: "#ede7cf",
  creamMuted: "#efe8d6",
  creamDeep: "#e3dcc6",
  black: "#111111",
  ink: "#191919",
  white: "#ffffff",
  stone: "#a6a6a0",
  muted: "#454545",
} as const;

export const breakpoints = {
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
} as const;

export const duration = {
  fast: 0.18,
  base: 0.32,
  slow: 0.7,
  reveal: 0.9,
} as const;

export const ease = {
  out: "power3.out",
  inOut: "power2.inOut",
  emphasized: "expo.out",
  soft: "power2.out",
} as const;

export const radii = {
  sm: "0.7rem",
  md: "1.15rem",
  lg: "1.65rem",
  xl: "2.4rem",
  card: "1.5rem",
  frame: "0.4rem",
  pill: "999px",
} as const;

export const layout = {
  navHeight: "var(--nav-height)",
  contentMax: "var(--content-max)",
  contentWide: "var(--content-wide)",
  sectionX: "var(--section-x)",
  sectionY: "var(--section-y)",
} as const;
