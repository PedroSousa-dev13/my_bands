import type { CSSProperties } from 'react'

import { IMAGES, STUDIO, type Album } from '../data'
import { cx } from '../lib/cx'

type Props = {
  album: Album
  /** Spins the face slowly in its own plane. */
  spin?: boolean
  /** Edge thickness in px; thicker reads better on large discs. */
  depth?: number
  className?: string
  style?: CSSProperties
}

/**
 * A record rendered in CSS from the album's own cover: chrome edge, a clear
 * hub, a punched centre and the wordmark at the bottom of the face. The
 * artwork is the record's real cover, so nothing is printed over it.
 */
export function Disc({ album, spin, depth = 6, className, style }: Props) {
  return (
    <div className={cx('disc', className)} style={style} aria-hidden>
      {[1, 0.66, 0.33].map((k) => (
        <div key={k} className="disc-edge" style={{ transform: `translateZ(${-depth * k}px)` }} />
      ))}
      <div className={cx('disc-face', spin && 'disc-spin')} style={{ backgroundImage: `url(${IMAGES[album.cover]})` }}>
        {album.veil && (
          <div
            className="absolute inset-0"
            style={{ background: album.veil === 'top' ? 'linear-gradient(180deg, rgb(0 0 0 / 0.62) 0%, rgb(0 0 0 / 0.2) 42%, transparent 60%)' : 'linear-gradient(0deg, rgb(0 0 0 / 0.6) 0%, rgb(0 0 0 / 0.18) 40%, transparent 58%)' }}
          />
        )}
        <p className="absolute inset-x-0 bottom-[7%] text-center font-display text-[3.2cqw] font-bold tracking-[-0.02em] text-paper/90 drop-shadow-[0_1px_4px_rgb(0_0_0/0.6)]">{STUDIO.wordmark}</p>
      </div>
    </div>
  )
}