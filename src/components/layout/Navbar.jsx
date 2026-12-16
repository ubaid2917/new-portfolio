/*
  Navbar
  Minimal fixed bar. Text uses mix-blend-difference so it stays readable
  over any section. Links scramble on hover.
  On phones: a two-line icon opens a small dropdown card with the links
  and a WhatsApp button. Tapping outside or pressing Escape closes it.
*/
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { links, navigation, profile } from '../../data/content.js'
import { easeOut } from '../../lib/motion.js'
import ScrambleText from '../ui/ScrambleText.jsx'

// Two lines that turn into an X when the menu is open
function MenuIcon({ open }) {
  return (
    <>
      <motion.span
        className="absolute h-[1.5px] w-5 rounded-full bg-fg"
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
        transition={{ duration: 0.3, ease: easeOut }}
      />
      <motion.span
        className="absolute h-[1.5px] w-5 rounded-full bg-fg"
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
        transition={{ duration: 0.3, ease: easeOut }}
      />
    </>
  )
}

function MobileMenu({ onClose }) {
  return (
    <>
      {/* dimmed, blurred page behind the menu; tap to close */}
      <motion.div
        aria-hidden
        className="fixed inset-0 z-40 bg-canvas/60 backdrop-blur-sm md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.nav
        aria-label="Mobile"
        className="fixed inset-x-4 top-[72px] z-40 origin-top rounded-2xl border border-line bg-raised p-2 shadow-2xl shadow-black/50 md:hidden"
        initial={{ opacity: 0, y: -10, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.97 }}
        transition={{ duration: 0.3, ease: easeOut }}
      >
        {navigation.map((item, index) => (
          <motion.a
            key={item.id}
            href={`#${item.id}`}
            onClick={onClose}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.05 + index * 0.04 }}
            className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[17px] font-medium transition-colors active:bg-elevated"
          >
            <span className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-accent">0{index + 1}</span>
              {item.label}
            </span>
            <span aria-hidden className="text-muted">→</span>
          </motion.a>
        ))}

        <div className="mt-1 border-t border-line px-2 pb-2 pt-3">
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="flex h-12 items-center justify-center rounded-xl bg-accent text-[15px] font-medium text-canvas"
          >
            Let's talk on WhatsApp
          </a>
        </div>
      </motion.nav>
    </>
  )
}

export default function Navbar({ ready }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // While the mobile menu is open: stop the page scrolling, close on Escape
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
        className="fixed inset-x-0 top-0 z-50 text-fg mix-blend-difference"
      >
        <div className="page-container flex h-[72px] items-center justify-between font-mono text-[12px] uppercase tracking-wider">
          <a href="#top" className="flex items-center gap-2" onClick={closeMenu}>
            <span className="h-2 w-2 rounded-full bg-fg" />
            <ScrambleText text={profile.name} />
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {navigation.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} className="opacity-70 transition-opacity hover:opacity-100">
                <span className="mr-1 opacity-50">0{index + 1}</span>
                <ScrambleText text={item.label} />
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="relative -mr-2 grid h-11 w-11 place-items-center md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>{menuOpen && <MobileMenu onClose={closeMenu} />}</AnimatePresence>
    </>
  )
}
