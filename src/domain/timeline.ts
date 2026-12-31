import { ALBUMS, type Album } from '../data'

/** The records oldest first; equal years read alphabetically. */
export type YearGroup = { year: number; albums: Album[] }

/** A decade with the records it holds, in the order they were pressed. */
export type DecadeShelf = {
  /** First year of the decade, e.g. 1980. */
  decade: number
  /** Label on the shelf, e.g. "1980s". */
  label: string
  /** First and last year that actually hold a record in this decade. */
  from: number
  to: number
  albums: Album[]
}

export type Timeline = {
  /** One entry per year that has records, with its records. */
  groups: YearGroup[]
  /** One shelf per decade that holds records, oldest first. */
  shelves: DecadeShelf[]
  first: number
  last: number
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

/**
 * The collection as a timeline: the records grouped by year and laid out on
 * decade shelves. Pure — no React, no CSS — so the grouping can be tested
 * without a browser.
 */
export function buildTimeline(albums: Album[] = ALBUMS): Timeline {
  const sorted = [...albums].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title))
  const first = sorted.length ? sorted[0].year : 0
  const last = sorted.length ? sorted[sorted.length - 1].year : 0
  const groups: YearGroup[] = [...new Set(sorted.map((a) => a.year))].map((year) => ({
    year,
    albums: sorted.filter((a) => a.year === year),
  }))
  const shelves: DecadeShelf[] = [...new Set(sorted.map((a) => Math.floor(a.year / 10) * 10))].map((decade) => {
    const held = sorted.filter((a) => Math.floor(a.year / 10) * 10 === decade)
    return {
      decade,
      label: `${decade}s`,
      from: held[0].year,
      to: held[held.length - 1].year,
      albums: held,
    }
  })
  return { groups, shelves, first, last }
}

/** The figures below the timeline, derived from the same records. */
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
