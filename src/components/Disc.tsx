import { useId, type CSSProperties } from 'react'

import { IMAGES, STUDIO, type Album } from '../data'
import { cx } from '../lib/cx'

/** Splits a title into at most two balanced lines for the disc print. */
function lines(title: string) {
  const words = title.split(' ')
  if (title.length <= 12 || words.length < 2) return [title]
  let best = 1
  let diff = Infinity
  for (let i = 1; i < words.length; i++) {
    const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length)
    if (d < diff) {
      diff = d
      best = i
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

type Props = {
  album: Album
  /** Spins the printed face slowly in its own plane. */
  spin?: boolean
  /** Edge thickness in px; thicker reads better on large discs. */
  depth?: number
  className?: string
  style?: CSSProperties
}

/**
 * A record rendered in CSS from the album's cover art: chrome edge, printed
 * label with the title and a credits ring, a clear hub and a punched centre.
 */
export function Disc({ album, spin, depth = 6, className, style }: Props) {
  const ring = useId().replace(/:/g, '')
  const { ink, place, veil } = album.print
  const titleLines = lines(album.title)
  const credits = `${album.artist}     ${album.label}     ${album.year}     ${STUDIO.wordmark}`
  return (
    <div className={cx('disc', className)} style={style} aria-hidden>
      {[1, 0.66, 0.33].map((k) => (
        <div key={k} className="disc-edge" style={{ transform: `translateZ(${-depth * k}px)` }} />
      ))}
      <div className={cx('disc-face', spin && 'disc-spin')} style={{ backgroundImage: `url(${IMAGES[album.cover]})` }}>
        {veil && (
          <div
            className="absolute inset-0"
            style={{ background: veil === 'top' ? 'linear-gradient(180deg, rgb(0 0 0 / 0.62) 0%, rgb(0 0 0 / 0.2) 42%, transparent 60%)' : 'linear-gradient(0deg, rgb(0 0 0 / 0.6) 0%, rgb(0 0 0 / 0.18) 40%, transparent 58%)' }}
          />
        )}
        <svg viewBox="0 0 100 100" className="disc-print absolute inset-0 size-full" fill={ink}>
          <defs>
            <path id={ring} d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
          </defs>
          <text fontSize="1.55" fontWeight={600} letterSpacing="0.45" opacity={0.8}>
            <textPath href={`#${ring}`} startOffset="2%">
              {credits}
            </textPath>
          </text>
          {place !== 'none' && (
            <text
              transform={`rotate(-9 50 50)`}
              textAnchor="middle"
              fontWeight={850}
              fontStyle="italic"
              fontSize={titleLines.length > 1 ? 9.6 : 11.5}
              letterSpacing="-0.15"
            >
              {titleLines.map((l, i) => (
                <tspan key={i} x="50" y={(place === 'top' ? (titleLines.length > 1 ? 21 : 27) : titleLines.length > 1 ? 72 : 77) + i * 9.4}>
                  {l}
                </tspan>
              ))}
            </text>
          )}
          <text x="50" y="94" textAnchor="middle" fontFamily="var(--font-display)" fontWeight={700} fontSize="3.4" opacity={0.9}>
            {STUDIO.wordmark}
          </text>
        </svg>
      </div>
    </div>
  )
}