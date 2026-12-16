/*
  Projects
  On large screens the section pins to the screen and the project cards slide
  sideways while you scroll down. On phones the cards simply stack.
  Every card shows an animated pipeline of how the system works.
*/
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { projects } from '../../data/content.js'
import Pipeline from '../ui/Pipeline.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'
import SpotlightCard from '../ui/SpotlightCard.jsx'

const pad = (number) => String(number).padStart(2, '0')

function ProjectCard({ project, index }) {
  return (
    <SpotlightCard
      as="article"
      data-cursor="Project"
      className="group flex w-full shrink-0 flex-col justify-between p-6 sm:p-8 lg:h-[min(60vh,540px)] lg:w-[46vw] lg:max-w-[640px]"
    >
      {/* big faded number in the corner */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 right-4 font-display text-[clamp(96px,10vw,160px)] font-bold leading-none text-fg/[0.03] transition-colors duration-700 group-hover:text-accent/[0.08]"
      >
        {pad(index + 1)}
      </span>

      {/* top row: company, AI badge, counter */}
      <div className="relative flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
            {project.where}
          </span>
          {project.ai && (
            <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
              ✦ AI
            </span>
          )}
        </div>
        <span className="font-mono text-[12px] text-muted">
          <span className="text-accent">{pad(index + 1)}</span> / {pad(projects.length)}
        </span>
      </div>

      <div className="relative mt-8 lg:mt-0">
        <h3 className="max-w-[20ch] font-display text-[clamp(22px,2vw,32px)] font-semibold leading-[1.05] tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-1">
          {project.title}
        </h3>
        <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-muted">{project.problem}</p>
      </div>

      <div className="relative mt-8 lg:mt-0">
        <div className="rounded-2xl border border-line bg-canvas/60 px-4 pt-3">
          <Pipeline steps={project.flow} />
        </div>
        <div className="mt-4 space-y-3">
          <p className="text-[14px] leading-relaxed">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent">How → </span>
            {project.how}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tool) => (
              <li key={tool} className="rounded-full bg-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SpotlightCard>
  )
}

function Intro() {
  return (
    <div className="flex shrink-0 flex-col justify-between lg:h-[min(60vh,540px)] lg:w-[30vw]">
      <SectionLabel number="02">Selected work</SectionLabel>
      <div>
        <SectionTitle lines={['Problems', "I've solved"]} className="mt-6" />
        <Reveal as="p" delay={0.1} className="mt-6 max-w-[34ch] text-[16px] leading-relaxed text-muted">
          Production work from my roles, plus what I'm building on the side.
        </Reveal>
      </div>
      <p className="mt-8 hidden font-mono text-[12px] uppercase tracking-wider text-muted lg:block">Keep scrolling →</p>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const [isWide, setIsWide] = useState(false)

  // Switch between the pinned (wide screens) and stacked (phones) layouts
  useEffect(() => {
    const check = () => setIsWide(window.innerWidth >= 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // How far the track has to slide so the last card ends at the right edge.
  // Re-measured whenever the track changes size (fonts loading, resizing).
  useEffect(() => {
    if (!isWide || !trackRef.current) return
    const measure = () => setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(trackRef.current)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [isWide])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  // distance lives in a motion value so the slide updates when it is re-measured
  const distanceValue = useMotionValue(0)
  useEffect(() => distanceValue.set(distance), [distance, distanceValue])
  const x = useTransform([smooth, distanceValue], ([progress, total]) => -progress * total)
  const progressWidth = useTransform(smooth, [0, 1], ['0%', '100%'])

  return (
    <section
      id="work"
      ref={sectionRef}
      style={isWide ? { height: `calc(100vh + ${distance}px)` } : undefined}
      className={isWide ? 'relative' : 'relative px-5 py-[clamp(56px,7vw,100px)] sm:px-8'}
    >
      {isWide ? (
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-6 px-8 will-change-transform">
            <Intro />
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </motion.div>

          {/* scroll progress */}
          <div className="absolute inset-x-8 bottom-8 h-px bg-line">
            <motion.div className="h-px bg-accent" style={{ width: progressWidth }} />
          </div>
        </div>
      ) : (
        <>
          <Intro />
          <div className="mt-12 space-y-5">
            {projects.map((project, index) => (
              <Reveal key={project.title}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
