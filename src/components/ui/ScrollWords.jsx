/*
  ScrollWords
  A paragraph whose words light up one by one as it scrolls through the screen.
  Words inside *stars* use the accent colour once lit.
*/
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

function Word({ children, progress, range, highlight }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className={highlight ? 'text-accent' : undefined}>
      {children}{' '}
    </motion.span>
  )
}

export default function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })

  // Split into words, remembering which ones were inside *stars*
  const words = []
  text.split(/(\*[^*]+\*)/).forEach((part) => {
    const highlight = part.startsWith('*')
    const clean = highlight ? part.slice(1, -1) : part
    clean.split(/\s+/).filter(Boolean).forEach((word) => words.push({ word, highlight }))
  })

  return (
    <p ref={ref} className={className}>
      {words.map((item, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          highlight={item.highlight}
        >
          {item.word}
        </Word>
      ))}
    </p>
  )
}
