import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { INDEX_MENU, NAV, STUDIO } from '../data'
import { cx } from '../lib/cx'
import type { Force } from './Button'

/** A centred text nav item; the active page gets ink and a dot beneath. */
export function navItemClass(active: boolean) {
  return cx(
    'relative inline-flex h-10 items-center px-1.5 text-[0.8rem] tracking-[-0.005em] transition-colors duration-(--duration-fast)',
    active ? 'text-ink' : 'text-faint hover:text-ink data-[force=hover]:text-ink',
  )
}
function Dot() {
  return <span aria-hidden className="round absolute bottom-[0.35rem] left-1/2 size-[3px] -translate-x-1/2 rounded-full bg-ink" />
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx('font-display text-[1.02rem] leading-none font-bold tracking-[-0.04em]', className)} style={{ fontVariationSettings: "'opsz' 18" }}>
      {STUDIO.wordmark}
    </span>
  )
}

export function IndexMenu({ force }: { force?: Force | 'open' }) {
  const [open, setOpen] = useState(force === 'open')
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()
  const { pathname } = useLocation()

  useEffect(() => setOpen(force === 'open'), [pathname, force])
  useEffect(() => {
    if (!open || force === 'open') return
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open, force])

  const items = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a') ?? [])
  const openAndFocus = (which: 'first' | 'last') => {
    setOpen(true)
    window.setTimeout(() => {
      const xs = items()
      ;(which === 'first' ? xs[0] : xs[xs.length - 1])?.focus()
    }, 20)
  }
  const onPanelKey = (e: KeyboardEvent) => {
    const xs = items()
    const i = xs.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      btn.current?.focus()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      xs[(i + 1) % xs.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      xs[(i - 1 + xs.length) % xs.length]?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="true"
        data-force={force === 'open' ? undefined : force}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            openAndFocus('first')
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            openAndFocus('last')
          } else if (e.key === 'Escape') setOpen(false)
        }}
        className={cx(navItemClass(open), 'gap-1')}
      >
        Index
        <ChevronDown aria-hidden className={cx('size-3 transition-transform duration-(--duration-fast)', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id={id}
            onKeyDown={onPanelKey}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 z-50 mt-1 w-64 -translate-x-1/2 rounded-md border border-line bg-card p-1.5 shadow-float"
          >
            <ul>
              {INDEX_MENU.map((m) => (
                <li key={m.label}>
                  <Link to={m.to} onClick={() => setOpen(false)} className="flex flex-col rounded-sm px-3 py-2 transition-colors hover:bg-paper-2 focus-visible:bg-paper-2">
                    <span className="text-[0.86rem]">{m.label}</span>
                    <span className="text-[0.74rem] text-faint">{m.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  return (
    <header className={cx('z-40 w-full', home ? 'absolute inset-x-0 top-0' : 'sticky top-0 border-b border-line bg-paper/90 backdrop-blur-md')}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-12 items-center justify-center gap-x-3 px-4 sm:gap-x-5">
        <Link to="/" aria-label={`${STUDIO.name}, home`} className="inline-flex h-10 items-center px-1.5">
          <Wordmark />
        </Link>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => navItemClass(isActive || (home && n.to === '/albums'))}>
            {({ isActive }) => (
              <>
                {n.label}
                {(isActive || (home && n.to === '/albums')) && <Dot />}
              </>
            )}
          </NavLink>
        ))}
        <IndexMenu />
      </nav>
    </header>
  )
}
