/*
  Reveal
  Fades and slides its children up the first time they scroll into view.
*/
import { motion } from 'motion/react'
import { easeOut } from '../../lib/motion.js'

export default function Reveal({ children, delay = 0, y = 28, as = 'div', className = '' }) {
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: easeOut, delay }}
    >
      {children}
    </Component>
  )
}
