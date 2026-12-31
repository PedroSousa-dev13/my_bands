/**
 * The breakpoints the design uses, in px. They mirror the Tailwind theme
 * defaults in src/styles.css — a media query string is built from here so the
 * JS and the `md:`/`lg:` classes never disagree about where the shelves replace
 * the rows.
 */
export const BREAKPOINTS = { sm: 640, md: 768, lg: 1024 } as const

/** Media query for screens at or above a breakpoint, e.g. above('lg'). */
export const above = (bp: keyof typeof BREAKPOINTS) => `(min-width: ${BREAKPOINTS[bp]}px)`