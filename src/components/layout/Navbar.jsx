/*
  Navbar
  Minimal fixed bar. Text uses mix-blend-difference so it stays readable
  over any section. Links scramble on hover. Full-screen menu on phones.
*/
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { navigation, profile } from '../../data/content.js'
import { easeInOut, easeOut } from '../../lib/motion.js'
import ScrambleText from '../ui/ScrambleText.jsx'

export default function Navbar({ ready }) {
  const [menuOpen, setMenuOpen] = useState(false)

  // Stop the page scrolling behind the open mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : ''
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
          <a href="#top" className="flex items-center gap-2">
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
            className="uppercase md:hidden"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-raised px-5 pb-12 md:hidden"
          >
            {navigation.map((item, index) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.06 }}
                className="flex items-baseline justify-between border-b border-line py-4"
              >
                <span className="font-display text-[48px] font-semibold uppercase leading-none tracking-tight">{item.label}</span>
                <span className="font-mono text-[12px] text-accent">0{index + 1}</span>
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
