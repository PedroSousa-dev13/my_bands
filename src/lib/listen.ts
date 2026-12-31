import { useSyncExternalStore } from 'react'

// One YouTube player for the whole site, created on the first gesture. Until
// someone spins the reel or presses "Listen", the page carries no player and no
// third-party script. Audio is never autoplayed: every play is a gesture.
//
// Browsers only allow sound after a real user gesture (a click or a key). A
// hover alone can be refused, so the first click/key on the page retries the
// clip the visitor asked for — that is what `retry` is for.

export type ListenState = { state: 'idle' | 'loading' | 'playing' | 'paused' | 'failed'; videoId: string | null; time: number; duration: number }

type YTPlayer = {
  loadVideoById: (id: string) => void
  playVideo: () => void
  pauseVideo: () => void
  stopVideo: () => void
  getCurrentTime: () => number
  getDuration: () => number
}
type YTNamespace = {
  Player: new (
    element: HTMLDivElement,
    options: {
      host?: string
      playerVars?: Record<string, string | number>
      events?: { onReady?: () => void; onError?: () => void; onStateChange?: (e: { data: number }) => void }
    },
  ) => YTPlayer
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

let player: YTPlayer | null = null
let starting: Promise<YTPlayer> | null = null
let ready = false
let pendingId: string | null = null
let state: ListenState = { state: 'idle', videoId: null, time: 0, duration: 0 }
let retry: string | null = null
let ticker: number | null = null
const subs = new Set<() => void>()

const set = (next: ListenState) => {
  state = next
  for (const f of subs) f()
}

// The mini player shows a progress bar, so the position is polled while playing.
const startTicker = () => {
  if (ticker !== null) return
  ticker = window.setInterval(() => {
    if (!player || !ready || state.state !== 'playing') return stopTicker()
    set({ state: 'playing', videoId: state.videoId, time: player.getCurrentTime() || 0, duration: player.getDuration() || 0 })
  }, 500)
}
const stopTicker = () => {
  if (ticker === null) return
  window.clearInterval(ticker)
  ticker = null
}

const loadApi = () =>
  new Promise<void>((resolve, reject) => {
    if (window.YT?.Player) return resolve()
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve()
    }
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    tag.onerror = () => reject(new Error('youtube api blocked'))
    document.head.appendChild(tag)
    window.setTimeout(() => reject(new Error('youtube api timeout')), 20000)
  })

const ensurePlayer = () => {
  starting ??= (async () => {
    await loadApi()
    const slot = document.createElement('div')
    slot.setAttribute('aria-hidden', 'true')
    // The player is audio-only: pin it to a hidden 1px box so no YouTube chrome
    // (play button, title, "Mais vídeos") ever shows on the page.
    slot.style.cssText = 'position:fixed;bottom:0;left:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;'
    document.body.appendChild(slot)
    player = new window.YT!.Player(slot, {
      host: 'https://www.youtube-nocookie.com',
      playerVars: { rel: 0, playsinline: 1 },
      events: {
        // loadVideoById before the player is ready fails; queue it instead.
        onReady: () => {
          ready = true
          const id = pendingId
          pendingId = null
          if (id && state.videoId === id) player?.loadVideoById(id)
        },
        onError: () => {
          stopTicker()
          set({ state: 'failed', videoId: state.videoId, time: 0, duration: 0 })
        },
        onStateChange: (e) => {
          if (e.data === 1) {
            retry = null
            set({ state: 'playing', videoId: state.videoId, time: player?.getCurrentTime() || 0, duration: player?.getDuration() || 0 })
            startTicker()
          } else if (e.data === 2) {
            stopTicker()
            set({ state: 'paused', videoId: state.videoId, time: state.time, duration: state.duration })
          } else if (e.data === 0) {
            retry = null
            stopTicker()
            set({ state: 'idle', videoId: null, time: 0, duration: 0 })
          } else if (e.data === 3) set({ state: 'loading', videoId: state.videoId, time: 0, duration: 0 })
        },
      },
    })
    // First real gesture on the page retries a clip the hover was refused.
    const onActivate = () => {
      const id = retry
      if (id && state.state !== 'playing') load(id)
    }
    document.addEventListener('pointerdown', onActivate)
    document.addEventListener('keydown', onActivate)
    // A hidden tab keeps playing otherwise. Guard the call: before `onReady`
    // the player object does not carry its methods yet.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && ready) player?.pauseVideo()
    })
    return player
  })()
  return starting
}

/** Load (and autoplay) a clip, whatever the current state. */
async function load(videoId: string) {
  try {
    await ensurePlayer()
    // A stop or another play may have happened while the player was starting.
    if (state.videoId !== videoId) return
    retry = videoId
    if (ready) player?.loadVideoById(videoId)
    else pendingId = videoId
  } catch {
    if (state.videoId === videoId) set({ state: 'failed', videoId, time: 0, duration: 0 })
  }
}

export function play(videoId: string) {
  if (!videoId) return
  if (state.videoId === videoId && (state.state === 'playing' || state.state === 'loading')) return
  set({ state: 'loading', videoId, time: 0, duration: 0 })
  void load(videoId)
}

/** Resume the paused clip where it stopped (never restarts it). */
export function resume() {
  if (ready) player?.playVideo()
}

export function pause() {
  if (ready) player?.pauseVideo()
  if (state.state === 'playing') set({ state: 'paused', videoId: state.videoId, time: state.time, duration: state.duration })
}

export function stop() {
  retry = null
  stopTicker()
  if (ready) player?.stopVideo()
  set({ state: 'idle', videoId: null, time: 0, duration: 0 })
}

export function useListen() {
  return useSyncExternalStore(
    (onChange) => {
      subs.add(onChange)
      return () => {
        subs.delete(onChange)
      }
    },
    () => state,
    () => state,
  )
}