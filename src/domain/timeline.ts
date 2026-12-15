import { ALBUMS, type Album } from '../data'

/** The records oldest first; equal years read alphabetically. */
export type YearGroup = { year: number; albums: Album[] }

/** A decade as one segment of the ruler, clamped to the years it actually holds. */
export type DecadeSegment = { label: string; from: number; to: number }

export type Timeline = {
  /** One entry per year that has records, with its records. */
  groups: YearGroup[]
  first: number
  last: number
  /** Decades that hold records, each spanning its own first-to-last year. */
  decades: DecadeSegment[]
  /** Position of a year on the ruler, in percent (edge inset included). */
  at: (year: number) => number
}

/** Plain counts for the "by the numbers" strip. */
export type WallStats = {
  records: number
  span: string
  countries: number
  labels: number
  genres: number
}

/** One figure for the strip: a label (copy) and its value (domain). */
export type Stat = { label: string; value: string }

/** Edge inset in percent of the ruler width, so the edge records never clip. */
export const TIMELINE_PAD = 4

/**
 * The collection as a timeline: the records grouped by year, the decade
 * segments and the year-to-percent scale of the ruler. Pure — no React, no
 * CSS — so the layout can be tested without a browser.
 */
export function buildTimeline(albums: Album[] = ALBUMS, pad: number = TIMELINE_PAD): Timeline {
  const sorted = [...albums].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title))
  const first = sorted.length ? sorted[0].year : 0
  const last = sorted.length ? sorted[sorted.length - 1].year : 0
  const span = last - first || 1
  const at = (year: number) => pad + ((year - first) / span) * (100 - 2 * pad)
  const groups: YearGroup[] = [...new Set(sorted.map((a) => a.year))].map((year) => ({
    year,
    albums: sorted.filter((a) => a.year === year),
  }))
  const decades: DecadeSegment[] = [...new Set(sorted.map((a) => Math.floor(a.year / 10) * 10))].map((d) => ({
    label: `${d}s`,
    from: at(Math.max(first, d)),
    to: at(Math.min(last, d + 9)),
  }))
  return { groups, first, last, decades, at }
}

/** The figures below the ruler, derived from the same records. */
export function wallStats(albums: Album[] = ALBUMS): WallStats {
  const years = albums.map((a) => a.year)
  return {
    records: albums.length,
    span: `${Math.min(...years)}–${Math.max(...years)}`,
    countries: new Set(albums.map((a) => a.country)).size,
    labels: new Set(albums.map((a) => a.label)).size,
    genres: new Set(albums.flatMap((a) => a.genres)).size,
  }
}