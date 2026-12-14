import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import type { Album } from '../data'
import { cx } from '../lib/cx'
import { pause, play, stop, useListen } from '../lib/listen'
import { useMedia } from '../lib/useMedia'
import { IconButton } from './Button'
import { CreditsTable, Take } from './Credits'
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
 * record's title, credits and personal takes sit around it. Arrow keys,
 * swipes, the corner controls or a click on a neighbouring disc move the reel.
 */
export function DiscStage({ albums, active, onChange }: Props) {
  const narrow = useMedia('(max-width: 1023px)')
  const phone = useMedia('(max-width: 639px)')
  const slots = phone ? NARROW : narrow ? MID : WIDE
  const n = albums.length
  const album = albums[active]
  const navigate = useNavigate()
  const drag = useRef<{ x: number; moved: boolean } | null>(null)
  const listen = useListen()
  const playing = listen.videoId ? albums.find((a) => a.listen?.videoId === listen.videoId) : undefined

  /** Spin to record i (by key, control or click) and start its Listen clip. */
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
        aria-label="Record reel, use the arrow keys to spin"
        className="stage relative h-[118vw] touch-pan-y overflow-hidden select-none sm:h-[80vw] lg:absolute lg:inset-0 lg:h-auto"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerLeave={() => pause()}
      >
        {albums.map((a, k) => {
          const d = Math.max(-3, Math.min(3, offset(k, active, n)))
          const [x, y, s, rz, rx, ry, o] = slots[d]
          const style = { '--x': x, '--y': y, '--s': s, '--rz': `${rz}deg`, '--rx': `${rx}deg`, '--ry': `${ry}deg`, opacity: o, zIndex: 10 - Math.abs(d) } as CSSProperties
          return (
            <div
              key={a.slug}
              className={cx('stage-slot', d === 0 ? 'cursor-pointer' : Math.abs(d) <= 2 && o ? 'cursor-pointer' : 'pointer-events-none')}
              style={style}
              aria-hidden
              onPointerEnter={() => {
                if (a.listen && k !== active) spinTo(k)
              }}
              onClick={() => {
                if (drag.current?.moved) return
                if (d === 0) navigate(`/albums/${a.slug}`)
                else spinTo(k)
              }}
            >
              <Disc album={a} spin={d === 0} depth={d === 0 ? 10 : 7} />
            </div>
          )
        })}
      </div>

      {/* Personal takes beneath the centre disc */}
      <div className="relative z-20 mx-auto max-w-md px-4 pt-2 pb-2 lg:absolute lg:top-[86%] lg:left-[50%] lg:w-[34rem] lg:max-w-none lg:-translate-x-[54%] lg:p-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={album.slug} className="grid grid-cols-2 gap-4 lg:gap-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {album.takes.slice(0, 2).map((t) => (
              <Take key={t} text={t} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Reel controls */}
      <div className="relative z-20 flex items-center justify-center gap-3 px-4 pt-4 pb-6 lg:absolute lg:right-3 lg:bottom-3 lg:p-0">
        <IconButton label="Previous record" onClick={() => go(-1)}>
          <ArrowLeft className="size-4" aria-hidden />
        </IconButton>
        <span className="min-w-12 text-center text-credit tabular-nums text-muted">
          {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <IconButton label="Next record" onClick={() => go(1)}>
          <ArrowRight className="size-4" aria-hidden />
        </IconButton>
        <p className="hidden text-credit text-faint lg:block">
          <kbd className="font-sans">&#8592;</kbd> <kbd className="font-sans">&#8594;</kbd> spin the reel
        </p>
      </div>

      {/* The Listen clip for the record in play, with a stop control. */}
      {playing && listen.state !== 'idle' && (
        <p className="relative z-20 flex items-center justify-center gap-2 px-4 pb-6 text-credit text-muted" role="status">
          <span className={cx('size-1.5 rounded-full', listen.state === 'playing' ? 'bg-ok' : 'bg-paper-3')} aria-hidden />
          A tocar: {playing.artist} — {playing.title}{' '}
          <span className="text-faint">({playing.listen!.label})</span>
          <button type="button" onClick={stop} className="link inline-flex min-h-10 items-center text-ink">
            Parar
          </button>
        </p>
      )}
    </section>
  )
}