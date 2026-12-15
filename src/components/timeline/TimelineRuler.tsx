import { Link } from 'react-router'

import type { Timeline } from '../../domain/timeline'
import { cx } from '../../lib/cx'
import { Disc } from '../Disc'

/** Discs on the ruler: the base size, one step larger where the ruler lives. */
const DISC_SIZES = 'w-10 lg:w-12'
/** Horizontal overlap between the two discs of a year that pressed two records. */
const PAIR_OVERLAP = '-ml-2.5'
/** Height of the whole ruler area: discs above the line, years below. */
const RULER_HEIGHT = 'h-[13rem]'
/** Where the decade labels sit, measured from the ruled line. */
const DECADE_LABEL_TOP = 'top-[calc(50%+2.6rem)]'

/** Wide screens: the ruler — the records placed on a ruled line by year. */
export function TimelineRuler({ timeline }: { timeline: Timeline }) {
  return (
    <div className={`relative ${RULER_HEIGHT} select-none`} role="group" aria-label="The collection by year">
      {timeline.decades.map((d) => (
        <div key={d.label} className="absolute top-1/2 h-px border-t border-rule" style={{ left: `${d.from}%`, width: `${Math.max(d.to - d.from, 0)}%` }} />
      ))}
      {timeline.decades.map((d) => (
        <span key={d.label} className={`absolute ${DECADE_LABEL_TOP} -translate-x-1/2 text-label text-faint`} style={{ left: `${(d.from + d.to) / 2}%` }}>
          {d.label}
        </span>
      ))}
      {timeline.groups.map((g) => (
        <div key={g.year} className="absolute inset-y-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${timeline.at(g.year)}%` }}>
          <div className="flex h-1/2 items-end justify-center">
            {g.albums.map((a, i) => (
              <Link
                key={a.slug}
                to={`/albums/${a.slug}`}
                aria-label={`${a.title}, ${a.year}`}
                title={`${a.title} (${a.year})`}
                className={cx('group transition-transform duration-(--duration-fast) hover:-translate-y-1', i > 0 && PAIR_OVERLAP)}
              >
                <Disc album={a} depth={3} className={DISC_SIZES} />
              </Link>
            ))}
          </div>
          <span className="pt-2.5 text-credit tabular-nums text-muted">{g.year}</span>
        </div>
      ))}
    </div>
  )
}