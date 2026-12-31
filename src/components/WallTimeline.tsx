import { TIMELINE_COPY } from '../content/timeline'
import { buildTimeline, wallStats, type Stat } from '../domain/timeline'
import { above } from '../lib/breakpoints'
import { useMedia } from '../lib/useMedia'
import { Section } from './Section'
import { DecadeShelves } from './timeline/DecadeShelves'
import { StatsStrip } from './timeline/StatsStrip'
import { WallRows } from './timeline/WallRows'

const TIMELINE = buildTimeline()
const STATS = wallStats()

/** The figures below the timeline, in reading order; the labels are copy. */
const NUMBERS: Stat[] = [
  { label: TIMELINE_COPY.statLabels.records, value: `${STATS.records}` },
  { label: TIMELINE_COPY.statLabels.years, value: STATS.span },
  { label: TIMELINE_COPY.statLabels.countries, value: `${STATS.countries}` },
  { label: TIMELINE_COPY.statLabels.labels, value: `${STATS.labels}` },
  { label: TIMELINE_COPY.statLabels.genres, value: `${STATS.genres}` },
]

/**
 * The collection as a timeline: the records on decade shelves, every title and
 * artist visible, with a strip of plain figures below. Phones get the same
 * chronological order as a plain list of rows.
 */
export function WallTimeline() {
  const wide = useMedia(above('md'))
  return (
    <Section id="timeline" title={TIMELINE_COPY.title} link={{ label: TIMELINE_COPY.link, to: '/albums' }} className="mt-20">
      <p className="mb-8 max-w-xl text-[0.95rem] leading-relaxed text-muted">{TIMELINE_COPY.intro}</p>
      {wide ? <DecadeShelves shelves={TIMELINE.shelves} /> : <WallRows groups={TIMELINE.groups} />}
      <StatsStrip title={TIMELINE_COPY.numbersTitle} stats={NUMBERS} />
    </Section>
  )
}
