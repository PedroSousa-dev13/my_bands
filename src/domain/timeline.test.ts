import { describe, expect, it } from 'vitest'

import { ALBUMS } from '../data'
import { buildTimeline, TIMELINE_PAD, wallStats } from './timeline'

const real = buildTimeline()

describe('buildTimeline', () => {
  it('places the collection oldest first, by year', () => {
    expect(real.first).toBe(1984)
    expect(real.last).toBe(2025)
    expect(real.groups.map((g) => g.year)).toEqual([1984, 1986, 1988, 1990, 1992, 1993, 1997, 1998, 2001, 2025])
    // Equal years read alphabetically — this is what pins the disc order on the wall.
    expect(real.groups[0].albums.map((a) => a.title)).toEqual(['Powerslave', 'Ride the Lightning'])
  })

  it('spreads the years between fixed edges', () => {
    expect(real.at(1984)).toBe(TIMELINE_PAD)
    expect(real.at(2025)).toBe(100 - TIMELINE_PAD)
    expect(real.at(1986)).toBeCloseTo(8.4878, 3)
    expect(real.at(1992)).toBeCloseTo(21.9512, 3)
  })

  it('keeps every position inside the inset, in order', () => {
    const at = real.groups.map((g) => real.at(g.year))
    for (const p of at) {
      expect(p).toBeGreaterThanOrEqual(TIMELINE_PAD)
      expect(p).toBeLessThanOrEqual(100 - TIMELINE_PAD)
    }
    for (let i = 1; i < at.length; i++) expect(at[i]).toBeGreaterThan(at[i - 1])
  })

  it('clamps each decade segment to its own years', () => {
    expect(real.decades).toEqual([
      { label: '1980s', from: real.at(1984), to: real.at(1989) },
      { label: '1990s', from: real.at(1990), to: real.at(1999) },
      { label: '2000s', from: real.at(2000), to: real.at(2009) },
      { label: '2020s', from: real.at(2020), to: real.at(2025) },
    ])
  })

  it('survives an empty collection and a lone record', () => {
    const empty = buildTimeline([])
    expect(empty.groups).toEqual([])
    expect(empty.decades).toEqual([])
    const one = buildTimeline([ALBUMS[0]])
    expect(one.groups).toHaveLength(1)
    expect(Number.isFinite(one.at(1984))).toBe(true)
  })
})

describe('wallStats', () => {
  it('counts the collection without inventing figures', () => {
    expect(wallStats(ALBUMS)).toEqual({
      records: 14,
      span: '1984–2025',
      countries: 5,
      labels: 12,
      genres: 7,
    })
  })
})