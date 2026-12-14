import { Link } from 'react-router'

import type { Album } from '../data'
import { cx } from '../lib/cx'
import { Disc } from './Disc'

/** A record in the grid: a tilted disc that straightens on hover, title and credits. */
export function AlbumCard({ album, force, className }: { album: Album; force?: 'hover' | 'focus'; className?: string }) {
  return (
    <Link to={`/albums/${album.slug}`} data-force={force} className={cx('group flex flex-col rounded-md p-2 -m-2', className)}>
      <div className="flex aspect-square items-center justify-center [perspective:1400px]">
        <div className="w-[86%] [transform-style:preserve-3d]">
          <Disc
            album={album}
            depth={5}
            className="transition-transform duration-(--duration-slow) ease-(--ease-out-soft) [transform:rotateZ(-10deg)_rotateX(34deg)_rotateY(-22deg)] group-hover:[transform:rotateZ(-4deg)_rotateX(14deg)_rotateY(-8deg)] group-data-[force=hover]:[transform:rotateZ(-4deg)_rotateX(14deg)_rotateY(-8deg)]"
          />
        </div>
      </div>
      <div className="mt-3 border-t border-rule pt-2">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[1.35rem] leading-[1.05] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{album.title}</h3>
          <span className="text-credit tabular-nums text-muted">{album.year}</span>
        </div>
        <p className="mt-1 text-credit text-muted">
          {album.artist}
          <span className="text-faint">{'  '}/{'  '}</span>
          {album.genres.slice(0, 2).join(', ')}
        </p>
      </div>
    </Link>
  )
}