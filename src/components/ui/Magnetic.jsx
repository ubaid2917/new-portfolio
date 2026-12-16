/*
  Magnetic
  Wraps anything and pulls it slightly towards the mouse while hovered.
  strength: how far it moves (0.3 = 30% of the distance to the pointer)
*/
import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })

  const onMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const box = ref.current.getBoundingClientRect()
    x.set((event.clientX - box.left - box.width / 2) * strength)
    y.set((event.clientY - box.top - box.height / 2) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x: springX, y: springY }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  )
}
