/*
  Cursor
  A small dot plus a ring that follows the mouse with a little lag.
  Elements with data-cursor="Text" make the ring grow and show that text.
  Links and buttons just make the ring bigger. Mouse users only.
*/
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [onLink, setOnLink] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduceMotion) return

    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const labelled = event.target.closest?.('[data-cursor]')
      setLabel(labelled ? labelled.dataset.cursor : '')
      setOnLink(!!event.target.closest?.('a, button, input, select, textarea'))
    }
    window.addEventListener('pointermove', onMove)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [x, y])

  if (!enabled) return null

  const ringSize = label ? 92 : onLink ? 56 : 34

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        animate={{ width: ringSize, height: ringSize }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2 rounded-full ${
          label ? 'bg-accent' : 'border border-fg/40'
        } grid place-items-center`}
      >
        {label && <span className="font-mono text-[11px] uppercase tracking-wider text-canvas">{label}</span>}
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className={`pointer-events-none fixed left-0 top-0 z-[96] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg ${label ? 'opacity-0' : ''}`}
      />
    </>
  )
}
