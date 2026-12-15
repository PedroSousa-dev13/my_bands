import { TIMELINE_COPY } from '../content/timeline'
import { buildTimeline, wallStats, type Stat } from '../domain/timeline'
import { above } from '../lib/breakpoints'
import { useMedia } from '../lib/useMedia'
import { Section } from './Section'
import { StatsStrip } from './timeline/StatsStrip'
import { TimelineRuler } from './timeline/TimelineRuler'
import { WallRows } from './timeline/WallRows'

const TIMELINE = buildTimeline()
const STATS = wallStats()

/** The figures below the ruler, in reading order; the labels are copy. */
const NUMBERS: Stat[] = [
  { label: TIMELINE_COPY.statLabels.records, value: `${STATS.records}` },
  { label: TIMELINE_COPY.statLabels.years, value: STATS.span },
  { label: TIMELINE_COPY.statLabels.countries, value: `${STATS.countries}` },
  { label: TIMELINE_COPY.statLabels.labels, value: `${STATS.labels}` },
  { label: TIMELINE_COPY.statLabels.genres, value: `${STATS.genres}` },
]

/**
 * The collection as a timeline: the records placed on a ruled line by year,
 * decade by decade, with a strip of plain figures below. Wide screens read the
 * ruler left to right — a year with two records gets two discs — while phones
 * get the same order as plain rows.
 */
export function WallTimeline() {
  const wide = useMedia(above('lg'))
  return (
    <Section id="timeline" title={TIMELINE_COPY.title} link={{ label: TIMELINE_COPY.link, to: '/albums' }} className="mt-20">
      <p className="mb-10 max-w-xl text-[0.95rem] leading-relaxed text-muted">{TIMELINE_COPY.intro}</p>
      {wide ? <TimelineRuler timeline={TIMELINE} /> : <WallRows groups={TIMELINE.groups} />}
      <StatsStrip title={TIMELINE_COPY.numbersTitle} stats={NUMBERS} />
    </Section>
  )
}