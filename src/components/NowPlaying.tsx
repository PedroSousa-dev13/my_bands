import { ChevronRight, Pause, Play, Square } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { ALBUMS, IMAGES } from '../data'
import { cx } from '../lib/cx'
import { pause, resume, stop, useListen } from '../lib/listen'
import { IconButton } from './Button'

/**
 * The mini player, docked at the bottom. Hidden it is a single arrow; a click
 * opens the panel (another click closes it) with the clip in play: cover,
 * title, progress bar, pause/resume and stop. It only exists while a clip
 * plays.
 */
export function NowPlaying() {
  const listen = useListen()
  const track = listen.videoId ? ALBUMS.find((a) => a.listen?.videoId === listen.videoId) : undefined
  const [open, setOpen] = useState(false)
  if (listen.state === 'idle' || !listen.videoId || !track) return null

  const playing = listen.state === 'playing'
  const pct = listen.duration > 0 ? Math.min(100, (listen.time / listen.duration) * 100) : 0

  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
      <IconButton
        label={open ? 'Close mini player' : 'Open mini player'}
        aria-expanded={open}
        aria-controls="now-playing"
        onClick={() => setOpen((o) => !o)}
        className="border border-line bg-paper shadow-card"
      >
        <ChevronRight aria-hidden className={cx('size-4 transition-transform duration-(--duration-fast)', open && 'rotate-180')} />
      </IconButton>

      {open && (
        <div
          id="now-playing"
          className="flex w-[22rem] max-w-[calc(100vw-5.5rem)] items-center gap-3 rounded-md border border-line bg-paper px-3 py-2 shadow-float"
        >
          <img src={IMAGES[track.cover]} alt="" className="size-10 shrink-0 rounded-sm object-cover" />
          <div className="min-w-0 flex-1">
            <Link to={`/albums/${track.slug}`} className="block truncate text-[0.84rem] font-medium text-ink hover:underline hover:underline-offset-2">
              {track.title}
            </Link>
            <p className="truncate text-credit text-muted">{track.artist}</p>
            <div
              role="progressbar"
              aria-label="Playback progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pct)}
              className="mt-1.5 h-0.5 w-full rounded-full bg-paper-3"
            >
              <div className="h-full rounded-full bg-ink transition-[width] duration-500 ease-linear" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <IconButton label={playing ? 'Pause' : 'Resume'} onClick={() => (playing ? pause() : resume())} className="shrink-0">
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </IconButton>
          <IconButton label="Stop" onClick={stop} className="shrink-0">
            <Square aria-hidden className="size-4" />
          </IconButton>
        </div>
      )}
    </div>
  )
}
