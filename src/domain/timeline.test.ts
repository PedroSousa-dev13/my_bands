import { describe, expect, it } from 'vitest'

import { ALBUMS } from '../data'
import { buildTimeline, wallStats } from './timeline'

const real = buildTimeline()

describe('buildTimeline', () => {
  it('places the collection oldest first, by year', () => {
    expect(real.first).toBe(1984)
    expect(real.last).toBe(2026)
    expect(real.groups.map((g) => g.year)).toEqual([1984, 1986, 1988, 1990, 1992, 1995, 1998, 1999, 2001, 2026])
    // Equal years read alphabetically — this is what pins the disc order on the wall.
    expect(real.groups[0].albums.map((a) => a.title)).toEqual(['Powerslave', 'Ride the Lightning'])
  })

  it('groups records on decade shelves, oldest first', () => {
    expect(real.shelves.map((s) => s.label)).toEqual(['1980s', '1990s', '2000s', '2020s'])
    expect(real.shelves.map((s) => s.albums.length)).toEqual([5, 7, 1, 1])
    expect(real.shelves.map((s) => `${s.from}-${s.to}`)).toEqual(['1984-1988', '1990-1999', '2001-2001', '2026-2026'])
    // Every record sits on exactly one shelf, in chronological order.
    expect(real.shelves.flatMap((s) => s.albums).map((a) => a.slug)).toHaveLength(14)
    for (const shelf of real.shelves) {
      for (let i = 1; i < shelf.albums.length; i++) {
        expect(shelf.albums[i].year).toBeGreaterThanOrEqual(shelf.albums[i - 1].year)
      }
    }
  })

  it('survives an empty collection and a lone record', () => {
    const empty = buildTimeline([])
    expect(empty.groups).toEqual([])
    expect(empty.shelves).toEqual([])
    const one = buildTimeline([ALBUMS[0]])
    expect(one.groups).toHaveLength(1)
    expect(one.shelves).toHaveLength(1)
    expect(one.shelves[0].albums).toEqual([ALBUMS[0]])
  })
})

describe('wallStats', () => {
  it('counts the collection without inventing figures', () => {
    expect(wallStats(ALBUMS)).toEqual({
      records: 14,
      span: '1984–2026',
      countries: 5,
      labels: 12,
      genres: 7,
    })
  })
})
