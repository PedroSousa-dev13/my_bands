import { Link } from 'react-router'

import type { YearGroup } from '../../domain/timeline'
import { Disc } from '../Disc'

/** Phones: the same order as rows, year left and records beside it. */
export function WallRows({ groups }: { groups: YearGroup[] }) {
  return (
    <div className="border-t border-line">
      {groups.map((g) => (
        <div key={g.year} className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line py-2.5">
          <span className="w-12 shrink-0 text-credit tabular-nums text-muted">{g.year}</span>
          {g.albums.map((a) => (
            <Link key={a.slug} to={`/albums/${a.slug}`} className="group flex min-h-10 items-center gap-2">
              <Disc album={a} depth={2} className="w-9 shrink-0" />
              <span className="text-credit text-muted group-hover:text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{a.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  )
}