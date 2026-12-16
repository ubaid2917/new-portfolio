/*
  Hero
  Left: who I am, a big headline that slides in line by line, intro,
  buttons and skill pills (AI first). Right: a live replay of the AI
  report engine (AiPipelineDemo).
  Below: numbers, social links and a scroll button.
  Everything animates in once the preloader has finished.
*/
import { motion } from 'motion/react'
import { hero, links, profile } from '../../data/content.js'
import { easeOut } from '../../lib/motion.js'
import AiPipelineDemo from '../ui/AiPipelineDemo.jsx'
import Highlight from '../ui/Highlight.jsx'
import Magnetic from '../ui/Magnetic.jsx'
import ScrambleText from '../ui/ScrambleText.jsx'

const socials = [
  ['GitHub', links.github],
  ['LinkedIn', links.linkedin],
  ['WhatsApp', links.whatsapp],
  ['Email', `mailto:${links.email}`],
]

// A labelled row of skill pills; `highlight` gives them the accent colour
function SkillChips({ label, items, highlight = false }) {
  const chipClass = highlight
    ? 'border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-canvas'
    : 'border-line text-muted hover:border-accent hover:text-fg'

  return (
    <div>
      <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">{label}</p>
      <ul className="flex flex-wrap gap-2" aria-label={label}>
        {items.map((item) => (
          <li
            key={item}
            className={`rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${chipClass}`}
          >
            {highlight && <span aria-hidden className="mr-1.5">✦</span>}
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Hero({ ready }) {
  // Fade + rise, started once `ready` (preloader finished) is true
  const fadeIn = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, ease: easeOut, delay },
  })

  return (
    <section id="top" className="relative overflow-hidden">
      {/* background */}
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-glow pointer-events-none absolute -right-40 -top-40 h-[640px] w-[760px]" />

      <div className="page-container relative flex min-h-[100svh] flex-col justify-between gap-12 pb-8 pt-[110px]">
        {/* main: text on the left, chat demo on the right */}
        <div className="grid flex-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <motion.p {...fadeIn(0.1)} className="inline-flex items-center gap-2 rounded-full border border-line bg-raised/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {hero.status}
            </motion.p>

            <motion.p {...fadeIn(0.15)} className="mt-6 font-mono text-[12px] uppercase tracking-wider text-accent">
              {hero.greeting}
            </motion.p>

            {/* headline: each line slides up from behind a mask */}
            <h1 className="mt-4 font-display text-[clamp(48px,7.4vw,118px)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] [font-stretch:80%]">
              <span className="sr-only">{profile.name}, </span>
              {hero.headline.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={ready ? { y: 0 } : {}}
                    transition={{ duration: 1, ease: easeOut, delay: 0.2 + index * 0.12 }}
                  >
                    <Highlight text={line} className="text-accent" />
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...fadeIn(0.6)} className="mt-6 max-w-[50ch] text-[17px] leading-relaxed text-fg/80">
              {hero.intro}
            </motion.p>

            <motion.div {...fadeIn(0.7)} className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-canvas transition-colors duration-300 hover:bg-fg"
                >
                  View my work
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] font-medium transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  Get in touch
                </a>
              </Magnetic>
            </motion.div>

            <motion.div {...fadeIn(0.8)} className="mt-10 space-y-4">
              <SkillChips label="AI integrations" items={hero.ai} highlight />
              <SkillChips label="Core stack" items={hero.stack} />
            </motion.div>
          </div>

          <motion.div
            className="lg:col-span-6 lg:px-12"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1, ease: easeOut, delay: 0.5 }}
          >
            <AiPipelineDemo />
            <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-wider text-muted">{hero.currently}</p>
          </motion.div>
        </div>

        {/* bottom row: numbers, socials, scroll button */}
        <motion.div {...fadeIn(1)} className="grid items-end gap-8 border-t border-line pt-6 md:grid-cols-12">
          <dl className="grid grid-cols-3 gap-4 md:col-span-6">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[clamp(28px,3vw,44px)] font-semibold leading-none tracking-tight [font-stretch:80%]">
                  {stat.value}
                </dd>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">{stat.label}</p>
              </div>
            ))}
          </dl>

          <nav aria-label="Social links" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-wider md:col-span-4 md:justify-center">
            {socials.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="text-muted transition-colors hover:text-fg"
              >
                <ScrambleText text={label} /> ↗
              </a>
            ))}
          </nav>

          <div className="hidden md:col-span-2 md:flex md:justify-end">
            <Magnetic strength={0.4}>
              <a
                href="#about"
                data-cursor="Scroll"
                className="group grid h-16 w-16 place-items-center rounded-full border border-line font-mono text-[16px] transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-canvas"
                aria-label="Scroll to about"
              >
                <span className="transition-transform duration-500 group-hover:translate-y-1">↓</span>
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
