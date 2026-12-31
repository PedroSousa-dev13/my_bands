import { Link } from 'react-router'

import type { YearGroup } from '../../domain/timeline'
import { Disc } from '../Disc'

/** Phones: the same order as plain rows, year in its own column, names always visible. */
export function WallRows({ groups }: { groups: YearGroup[] }) {
  return (
    <div className="border-t border-line">
      {groups.map((g) => (
        <div key={g.year} className="grid grid-cols-[3rem_1fr] items-start gap-x-3 border-b border-line py-3">
          <span className="pt-2 text-credit tabular-nums text-muted">{g.year}</span>
          <div className="flex flex-col gap-2.5">
            {g.albums.map((a) => (
              <Link key={a.slug} to={`/albums/${a.slug}`} className="group flex min-h-10 items-center gap-3 rounded-sm">
                <Disc album={a} depth={2} className="w-10 shrink-0" />
                <span className="min-w-0">
                  <span className="block font-display text-[1.05rem] leading-[1.1] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[3px]">
                    {a.title}
                  </span>
                  <span className="mt-0.5 block text-credit text-muted">{a.artist}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
