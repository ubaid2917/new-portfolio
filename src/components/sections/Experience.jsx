/*
  Experience
  A vertical timeline. The accent line draws itself as you scroll,
  and each dot lights up as its job comes into view.
*/
import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { experience } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

function Job({ job, index }) {
  return (
    <div className="relative grid gap-4 pb-16 pl-10 md:grid-cols-12 md:gap-6 md:pl-0">
      {/* dot on the timeline */}
      <motion.span
        aria-hidden
        className="absolute left-0 top-2 h-3 w-3 -translate-x-[5px] rounded-full border border-line bg-canvas md:left-[25%]"
        whileInView={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)', scale: 1.3 }}
        viewport={{ margin: '-45% 0px -45% 0px' }}
        transition={{ duration: 0.3 }}
      />

      <Reveal className="font-mono text-[12px] uppercase tracking-wider text-muted md:col-span-3">{job.period}</Reveal>

      <Reveal delay={0.05} className="md:col-span-4 md:pl-10">
        <h3 className="font-display text-[clamp(32px,3.6vw,52px)] font-semibold uppercase leading-none tracking-[-0.03em] [font-stretch:80%]">
          {job.company}
        </h3>
        <p className="mt-2 font-mono text-[12px] uppercase tracking-wider text-accent">{job.role}</p>
        <p className="mt-4 text-[15px] text-muted">{job.blurb}</p>
      </Reveal>

      <Reveal delay={0.1} className="md:col-span-5">
        <ul className="space-y-3">
          {job.points.map((point) => (
            <li key={point} className="text-[15px] leading-relaxed">
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-5 font-mono text-[12px] uppercase tracking-wider text-muted">{job.stack.join(' · ')}</p>
      </Reveal>

      <span className="sr-only">Role {index + 1}</span>
    </div>
  )
}

export default function Experience() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.6', 'end 0.6'] })

  return (
    <section id="experience" className="page-container pb-[clamp(16px,2vw,32px)]">
      <SectionLabel number="04">Experience</SectionLabel>
      <SectionTitle lines={["Where I've", 'shipped']} className="mt-6" />

      <div ref={listRef} className="relative mt-12">
        {/* grey track + accent line that grows with scroll */}
        <span aria-hidden className="absolute bottom-16 left-0 top-2 w-px bg-line md:left-[25%]" />
        <motion.span
          aria-hidden
          className="absolute left-0 top-2 w-px origin-top bg-accent md:left-[25%]"
          style={{ scaleY: scrollYProgress, bottom: 64 }}
        />
        {experience.map((job, index) => (
          <Job key={job.company} job={job} index={index} />
        ))}
      </div>
    </section>
  )
}
