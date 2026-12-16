/*
  Skills
  Two giant rows of tool names moving in opposite directions.
  They speed up and lean (skew) when you scroll fast. Education follows.
*/
import { useRef } from 'react'
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity,
} from 'motion/react'
import { education, skills } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

const allTools = skills.flatMap((group) => group.items)
const half = Math.ceil(allTools.length / 2)
const rows = [allTools.slice(0, half), allTools.slice(half)]

// Keeps a value looping between min and max (used to make the strip endless)
const wrap = (min, max, value) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

function VelocityRow({ items, baseSpeed }) {
  const offset = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false })
  const skew = useTransform(velocity, [-2000, 2000], [-8, 8])
  const x = useTransform(offset, (value) => `${wrap(-50, 0, value)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseSpeed * (delta / 1000)
    if (boost.get() < 0) direction.current = -1
    else if (boost.get() > 0) direction.current = 1
    move += direction.current * move * Math.abs(boost.get())
    offset.set(offset.get() + move)
  })

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div style={{ x, skewX: skew }} className="flex w-max">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {items.map((tool, index) => (
              <span
                key={`${copy}-${tool}`}
                className={`px-4 font-display text-[clamp(28px,4vw,60px)] font-semibold uppercase leading-[1.05] tracking-[-0.03em] [font-stretch:80%] ${
                  index % 2 ? 'text-outline' : 'text-fg'
                }`}
              >
                {tool}
                <span className="pl-6 text-accent">*</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="pb-[clamp(40px,5vw,72px)]">
      <div className="page-container">
        <SectionLabel number="05">Toolbox</SectionLabel>
      </div>

      <div className="mt-8 space-y-1">
        <VelocityRow items={rows[0]} baseSpeed={-2.2} />
        <VelocityRow items={rows[1]} baseSpeed={2.2} />
      </div>

      <div className="page-container mt-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel number="06">Education</SectionLabel>
        </div>
        <div className="md:col-span-8">
          {education.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.06 * index}
              className="flex flex-col gap-2 border-b border-line py-6 first:border-t sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <h3 className="font-display text-[26px] font-medium tracking-tight">{item.title}</h3>
                <p className="mt-1 text-[15px] text-muted">{item.place}</p>
              </div>
              <p className="font-mono text-[12px] uppercase tracking-wider text-muted">{item.period}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
