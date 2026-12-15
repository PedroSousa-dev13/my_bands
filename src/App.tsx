import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { NowPlaying } from './components/NowPlaying'
import { AlbumPage } from './pages/Album'
import { Albums } from './pages/Albums'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

// The style guide is a developer page; load it on demand.
const Styleguide = lazy(() => import('./pages/Styleguide').then((m) => ({ default: m.Styleguide })))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // Plain navigations start at the top, as before.
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    // An anchor target lives inside the incoming page, and with a "wait" page
    // transition it mounts a moment after the location changes — so retry on
    // frames for a while before giving up on the hash.
    const deadline = performance.now() + 2_000
    const seek = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
      } else if (performance.now() < deadline) {
        requestAnimationFrame(seek)
      }
    }
    seek()
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 focus:outline-none"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="albums" element={<Albums />} />
          <Route path="albums/:slug" element={<AlbumPage />} />
          <Route
            path="styleguide"
            element={
              <Suspense fallback={<div className="min-h-svh" />}>
                <Styleguide />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ScrollManager />
        <div className="flex min-h-svh flex-col">
          <Header />
          <Pages />
          <Footer />
          <NowPlaying />
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}