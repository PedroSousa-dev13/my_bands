import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import type { Album } from '../data'
import { cx } from '../lib/cx'
import { pause, play } from '../lib/listen'
import { useMedia } from '../lib/useMedia'
import { CreditsTable } from './Credits'
import { Disc } from './Disc'

/** [x %, y %, size % of stage width, rotateZ, rotateX, rotateY, opacity] per offset from the centre disc. */
type Slot = [number, number, number, number, number, number, number]
const WIDE: Record<number, Slot> = {
  [-3]: [-34, 92, 22, -6, 44, -30, 0],
  [-2]: [-2.5, 66.5, 23, -8, 42, -32, 1],
  [-1]: [19.5, 64, 30.5, -10, 40, -28, 1],
  0: [52, 51.5, 38.5, -14, 36, -24, 1],
  1: [87.5, 27.5, 38, -8, 22, -24, 1],
  2: [124, 4, 30, -6, 20, -20, 1],
  3: [150, -30, 24, -6, 20, -20, 0],
}
const NARROW: Record<number, Slot> = {
  [-3]: [-60, 96, 40, -8, 40, -30, 0],
  [-2]: [-36, 88, 44, -8, 40, -30, 0],
  [-1]: [3, 80, 50, -10, 40, -28, 1],
  0: [54, 47, 80, -14, 34, -22, 1],
  1: [108, 13, 60, -8, 22, -24, 1],
  2: [140, -20, 50, -6, 20, -20, 0],
  3: [160, -30, 40, -6, 20, -20, 0],
}
const MID: Record<number, Slot> = {
  [-3]: [-50, 96, 34, -8, 40, -30, 0],
  [-2]: [-30, 88, 36, -8, 40, -30, 0],
  [-1]: [10, 76, 38, -10, 40, -28, 1],
  0: [52, 48, 60, -14, 34, -22, 1],
  1: [96, 18, 46, -8, 22, -24, 1],
  2: [130, -20, 40, -6, 20, -20, 0],
  3: [150, -30, 34, -6, 20, -20, 0],
}

/** Offset of record k from the active record, wrapped into [-n/2, n/2). */
function offset(k: number, active: number, n: number) {
  return ((((k - active) % n) + n + Math.floor(n / 2)) % n) - Math.floor(n / 2)
}

export function creditRows(a: Album) {
  return [
    { label: 'Artist', value: [a.artist] },
    { label: 'Year', value: [String(a.year)] },
    { label: 'Label', value: [a.label] },
  ]
}

type Props = { albums: Album[]; active: number; onChange: (i: number) => void }

/**
 * The home hero: records as discs drifting along a diagonal. The centre
 * record's title and credits sit top left. Records swap by keyboard (←/→,
 * Home/End) or by holding and pulling the reel left or right. A click opens
 * the centre record's page. Personal notes live on each record's own page.
 */
export function DiscStage({ albums, active, onChange }: Props) {
  const narrow = useMedia('(max-width: 1023px)')
  const phone = useMedia('(max-width: 639px)')
  const hasHover = useMedia('(hover: hover)')
  const slots = phone ? NARROW : narrow ? MID : WIDE
  const n = albums.length
  const album = albums[active]
  const navigate = useNavigate()
  const drag = useRef<{ x: number; moved: boolean } | null>(null)

  /** Spin to record i (by key or touch swipe) and start its Listen clip. */
  const spinTo = (i: number) => {
    onChange(i)
    const clip = albums[i]?.listen
    if (clip) void play(clip.videoId)
  }
  const go = (d: number) => spinTo((active + d + n) % n)

  // While the reel is on the page, the arrow keys belong to it: ←/→ spin,
  // Home/End jump. No hover, no focus and no click required — and the page
  // itself never scrolls on arrows.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        go(-1)
      } else if (e.key === 'Home') {
        e.preventDefault()
        spinTo(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        spinTo(n - 1)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, spinTo, n])

  // Hold and pull: a drag of more than 40px spins the reel (mouse, touch or
  // pen). A click that never became a drag still opens the centre record.
  const onDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, moved: false }
  }
  const onUp = (e: PointerEvent) => {
    const s = drag.current
    if (!s) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 40) {
      s.moved = true
      go(dx < 0 ? 1 : -1)
    }
  }

  return (
    <section aria-roledescription="carousel" aria-label="Featured records" className="relative lg:h-svh lg:min-h-[640px] lg:max-h-[1100px]">
      <p className="sr-only" aria-live="polite">
        Record {active + 1} of {n}: {album.title} by {album.artist}
      </p>

      {/* Title and credits: top left on wide screens, above the reel on phones. */}
      <div className="relative z-20 px-4 pt-14 lg:absolute lg:top-[0.6rem] lg:left-[0.45rem] lg:w-[18.5rem] lg:px-0 lg:pt-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={album.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="font-display text-hero text-ink">
              <Link to={`/albums/${album.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                {album.title}
              </Link>
            </h1>
            <CreditsTable rows={creditRows(album)} className="mt-2.5" />
            <p className="mt-3 flex items-center justify-between border-t border-rule pt-2 text-credit">
              <Link to={`/albums/${album.slug}`} className="link inline-flex min-h-10 items-center lg:min-h-0">
                About the record
              </Link>
              <span className="text-muted">{album.country}</span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* The reel */}
      <div
        role="group"
        aria-label="Record reel; swipe or use the arrow keys to spin"
        className="stage relative h-[118vw] touch-pan-y overflow-hidden select-none sm:h-[80vw] lg:absolute lg:inset-0 lg:h-auto"
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return
          onDown(e)
        }}
        onPointerUp={onUp}
        onPointerCancel={() => {
          drag.current = null
        }}
        onPointerLeave={(e) => {
          // Touch pointers leave as soon as the finger lifts; pausing there
          // would cut the clip the swipe just started.
          if (e.pointerType !== 'touch') pause()
        }}
      >
        {albums.map((a, k) => {
          const d = Math.max(-3, Math.min(3, offset(k, active, n)))
          const [x, y, s, rz, rx, ry, o] = slots[d]
          const style = { '--x': x, '--y': y, '--s': s, '--rz': `${rz}deg`, '--rx': `${rx}deg`, '--ry': `${ry}deg`, opacity: o, zIndex: 10 - Math.abs(d) } as CSSProperties
          return (
            <div
              key={a.slug}
              className={cx('stage-slot', d === 0 ? 'cursor-pointer' : 'pointer-events-none')}
              style={style}
              aria-hidden
              onClick={() => {
                if (drag.current?.moved) return
                if (d === 0) navigate(`/albums/${a.slug}`)
              }}
            >
              <Disc album={a} spin={d === 0} depth={d === 0 ? 10 : 7} />
            </div>
          )
        })}
      </div>

      {/* Counter and the spin hint: arrows on a keyboard, a swipe on touch. */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 pt-4 pb-6 lg:absolute lg:right-3 lg:bottom-3 lg:p-0">
        <span className="min-w-12 text-center text-credit tabular-nums text-muted">
          {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <p className="text-credit text-faint">
          {hasHover ? (
            <>
              <kbd className="font-sans">&#8592;</kbd> <kbd className="font-sans">&#8594;</kbd> spin the reel
            </>
          ) : (
            'Swipe to spin the reel'
          )}
        </p>
      </div>
    </section>
  )
}