/*
  Preloader
  The name slides up letter by letter while a thin line fills underneath,
  then the screen closes in toward the centre to reveal the page.

  It only plays on the first visit in a browser tab: refreshing the page
  skips it. Calls onDone as soon as the page should start animating in.
*/
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../../data/content.js'
import { easeInOut, easeOut } from '../../lib/motion.js'

const SHOW_FOR_MS = 1500
const SEEN_KEY = 'portfolio-intro-seen'

// sessionStorage can throw in private mode or sandboxed viewers
function hasSeenIntro() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}
function rememberIntroSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    /* nothing to do */
  }
}

export default function Preloader({ onDone }) {
  const [shouldPlay] = useState(() => !hasSeenIntro())
  const [visible, setVisible] = useState(shouldPlay)

  useEffect(() => {
    if (!shouldPlay) {
      onDone()
      return
    }

    // Lock scrolling while the loader covers the page
    document.documentElement.style.overflow = 'hidden'
    const timer = setTimeout(() => {
      rememberIntroSeen()
      setVisible(false)
      document.documentElement.style.overflow = ''
      onDone()
    }, SHOW_FOR_MS)

    return () => {
      clearTimeout(timer)
      document.documentElement.style.overflow = ''
    }
  }, [shouldPlay, onDone])

  const letters = profile.name.split('')

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-raised"
          initial={{ clipPath: 'inset(0% 0 0% 0)' }}
          exit={{ clipPath: 'inset(50% 0 50% 0)' }}
          transition={{ duration: 0.8, ease: easeInOut }}
        >
          <div className="flex flex-col items-center gap-5">
            {/* name, one letter at a time */}
            <p className="flex overflow-hidden font-display text-[clamp(36px,6vw,72px)] font-semibold uppercase leading-none tracking-[-0.03em] [font-stretch:80%]">
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, ease: easeOut, delay: 0.04 * index }}
                >
                  {letter === ' ' ? ' ' : letter}
                </motion.span>
              ))}
            </p>

            {/* progress line */}
            <div className="h-px w-[min(260px,60vw)] overflow-hidden bg-line">
              <motion.div
                className="h-px origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: easeInOut, delay: 0.15 }}
              />
            </div>

            <motion.p
              className="font-mono text-[11px] uppercase tracking-wider text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {profile.role} · Portfolio {new Date().getFullYear()}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
