/*
  Pipeline
  A small animated system diagram: nodes in a row with "data packets"
  travelling from the first node to the last, again and again.
  steps: e.g. ['Request', 'Redis', 'SQL', 'Response']
*/
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

// On phones the diagram is drawn narrower so the labels stay readable
const SIZES = {
  wide: { width: 600, padding: 36, label: 13 },
  narrow: { width: 340, padding: 30, label: 11 },
}
const HEIGHT = 96
const PACKETS = 3
const TRIP_SECONDS = 3.6

export default function Pipeline({ steps }) {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)')
    const update = () => setNarrow(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const { width: WIDTH, padding: PADDING, label } = narrow ? SIZES.narrow : SIZES.wide
  const gap = (WIDTH - PADDING * 2) / (steps.length - 1)
  const nodeX = steps.map((_, index) => PADDING + index * gap)
  const lineY = 34

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full overflow-visible" role="img" aria-label={steps.join(' to ')}>
      {/* connecting line */}
      <line x1={nodeX[0]} x2={nodeX[nodeX.length - 1]} y1={lineY} y2={lineY} stroke="var(--color-line)" strokeWidth="1.5" strokeDasharray="4 6" />

      {/* moving packets */}
      {Array.from({ length: PACKETS }).map((_, index) => (
        <motion.circle
          key={index}
          r="4"
          cy={lineY}
          fill="var(--color-accent)"
          style={{ filter: 'drop-shadow(0 0 6px var(--color-accent))' }}
          initial={{ cx: nodeX[0], opacity: 0 }}
          animate={{ cx: [nodeX[0], nodeX[nodeX.length - 1]], opacity: [0, 1, 1, 0] }}
          transition={{ duration: TRIP_SECONDS, ease: 'linear', repeat: Infinity, delay: (index * TRIP_SECONDS) / PACKETS, times: [0, 0.08, 0.92, 1] }}
        />
      ))}

      {/* nodes, each pulsing when a packet would reach it */}
      {steps.map((step, index) => (
        <g key={step}>
          <motion.circle
            cx={nodeX[index]}
            cy={lineY}
            r="11"
            fill="none"
            stroke="var(--color-accent)"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0, 0.8, 0], scale: [1, 1.9, 2.2] }}
            style={{ transformOrigin: `${nodeX[index]}px ${lineY}px` }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatDelay: TRIP_SECONDS / PACKETS - 1.2 > 0 ? TRIP_SECONDS / PACKETS - 1.2 : 0,
              delay: (index / (steps.length - 1)) * TRIP_SECONDS * 0.84 + TRIP_SECONDS * 0.08,
            }}
          />
          <circle cx={nodeX[index]} cy={lineY} r="7" fill="var(--color-raised)" stroke="var(--color-fg)" strokeOpacity="0.5" />
          <text x={nodeX[index]} y={HEIGHT - 12} textAnchor="middle" className="fill-muted font-mono" style={{ fontSize: label }}>
            {step}
          </text>
        </g>
      ))}
    </svg>
  )
}
