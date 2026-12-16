/*
  AiPipelineDemo
  A card that replays, on a loop, how the AI report engine works:
  - a light runs around the card's border
  - a progress bar and a timer at the top
  - each step lights up in turn, with a data dot flowing to the next step
  - during "generating" the sample report types itself out
  - at the end a "delivered" notice slides in, then it all replays
  Tech badges float around the card on large screens.
  Steps, text and badges live in aiDemo in data/content.js.
*/
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { aiDemo } from '../../data/content.js'
import { easeOut } from '../../lib/motion.js'

const STEP_MS = 1100 // how long a normal step stays active
const TYPE_MS = 28 // delay between typed characters
const RESTART_MS = 3500 // pause on the finished state before replaying

const { steps, sampleReport, badges } = aiDemo

// Where each floating badge sits around the card (large screens only)
const BADGE_SPOTS = [
  '-left-10 top-16',
  '-right-8 top-1/3',
  '-left-12 bottom-28',
  '-right-10 bottom-12',
]

/* ---------- pieces ---------- */

function StepIcon({ state }) {
  if (state === 'done') {
    return (
      <motion.span
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        className="grid h-7 w-7 place-items-center rounded-full bg-accent text-[13px] text-canvas shadow-[0_0_16px_rgb(143_140_255/0.6)]"
      >
        ✓
      </motion.span>
    )
  }
  if (state === 'active') {
    return (
      <span className="relative grid h-7 w-7 place-items-center">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-accent/25 border-t-accent"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        />
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>
    )
  }
  return <span className="grid h-7 w-7 place-items-center rounded-full border border-line" />
}

// The line between two steps: fills when done, a dot flows down while active
function Connector({ state }) {
  return (
    <span aria-hidden className="absolute left-[13px] top-[38px] h-[calc(100%-26px)] w-px overflow-hidden bg-line">
      <motion.span
        className="absolute inset-0 origin-top bg-accent"
        animate={{ scaleY: state === 'done' ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
      {state === 'active' && (
        <motion.span
          className="absolute left-0 h-2 w-px bg-accent shadow-[0_0_6px_var(--color-accent)]"
          animate={{ top: ['-10%', '110%'] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </span>
  )
}

function FloatingBadges() {
  return badges.map((badge, index) => (
    <motion.span
      key={badge}
      aria-hidden
      className={`absolute z-10 hidden rounded-full border border-line bg-raised/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted shadow-lg shadow-black/30 backdrop-blur lg:block ${BADGE_SPOTS[index % BADGE_SPOTS.length]}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
      transition={{
        opacity: { delay: 1 + index * 0.15 },
        scale: { delay: 1 + index * 0.15 },
        y: { duration: 3.5 + index * 0.6, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <span className="mr-1.5 text-accent">●</span>
      {badge}
    </motion.span>
  ))
}

/* ---------- the card ---------- */

export default function AiPipelineDemo() {
  const reduceMotion = useReducedMotion()
  // active = index of the running step; steps.length means everything is done
  const [active, setActive] = useState(reduceMotion ? steps.length : 0)
  const [typed, setTyped] = useState(reduceMotion ? sampleReport.length : 0)
  const [elapsed, setElapsed] = useState(0) // tenths of a second

  const finished = active >= steps.length
  const writing = steps[active]?.writesReport

  // Step through the pipeline
  useEffect(() => {
    if (reduceMotion) return

    if (finished) {
      const timer = setTimeout(() => {
        setActive(0)
        setTyped(0)
        setElapsed(0)
      }, RESTART_MS)
      return () => clearTimeout(timer)
    }

    // The generating step types the report, one character at a time
    if (writing && typed < sampleReport.length) {
      const timer = setTimeout(() => setTyped(typed + 1), TYPE_MS)
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(() => setActive(active + 1), writing ? 500 : STEP_MS)
    return () => clearTimeout(timer)
  }, [active, typed, writing, finished, reduceMotion])

  // Running timer
  useEffect(() => {
    if (reduceMotion || finished) return
    const timer = setInterval(() => setElapsed((value) => value + 1), 100)
    return () => clearInterval(timer)
  }, [finished, reduceMotion])

  const stateOf = (index) => (index < active ? 'done' : index === active ? 'active' : 'waiting')
  // progress: finished steps, plus how far the report has typed during "generating"
  const progress = finished ? 1 : (active + (writing ? typed / sampleReport.length : 0)) / steps.length

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      {/* soft accent glow behind the card */}
      <motion.div
        aria-hidden
        className="absolute -inset-12 rounded-full bg-accent/15 blur-3xl"
        animate={{ opacity: [0.6, 1, 0.6], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <FloatingBadges />

      <div className="spin-border relative overflow-hidden rounded-[28px] shadow-2xl shadow-black/40">
        {/* progress bar */}
        <div className="h-[3px] bg-line/60">
          <motion.div className="h-full origin-left bg-accent" animate={{ scaleX: progress }} transition={{ duration: 0.3 }} />
        </div>

        {/* header */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="text-[15px] font-medium">{aiDemo.title}</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{aiDemo.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] tabular-nums text-muted">{(elapsed / 10).toFixed(1)}s</span>
            <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
              <span className={`h-1.5 w-1.5 rounded-full bg-accent ${finished ? '' : 'animate-pulse'}`} />
              {finished ? 'Done' : 'Running'}
            </span>
          </div>
        </div>

        {/* steps */}
        <ol className="space-y-1 px-5 py-4">
          {steps.map((step, index) => {
            const state = stateOf(index)
            return (
              <li key={step.label} className="relative flex items-center gap-4 py-2">
                {index < steps.length - 1 && <Connector state={state} />}
                <StepIcon state={state} />
                <motion.div
                  animate={{ opacity: state === 'waiting' ? 0.4 : 1, x: state === 'active' ? 4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-[14px] font-medium">{step.label}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{step.detail}</p>
                </motion.div>
              </li>
            )
          })}
        </ol>

        {/* report preview */}
        <div className="relative min-h-[150px] border-t border-line px-5 py-4">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">Sample output</p>
          <p className="min-h-[66px] text-[13px] leading-relaxed text-fg/80" aria-label={sampleReport}>
            {typed > 0 ? sampleReport.slice(0, typed) : <span className="text-muted/50">Waiting for the model…</span>}
            {writing && <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-accent" />}
          </p>

          {/* "delivered" notice at the end */}
          <AnimatePresence>
            {finished && !reduceMotion && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: easeOut }}
                className="mt-3 flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-[12px] text-accent"
              >
                ✉ {aiDemo.doneMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
