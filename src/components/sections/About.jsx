/*
  About
  1. A statement that lights up word by word on scroll.
  2. My story next to the way I work.
  3. What I'm good at, as a bento grid: a big featured tile (AI) plus
     smaller tiles, all with a mouse-following spotlight.
*/
import { about } from '../../data/content.js'
import Icon from '../ui/Icon.jsx'
import Pipeline from '../ui/Pipeline.jsx'
import Reveal from '../ui/Reveal.jsx'
import SpotlightCard from '../ui/SpotlightCard.jsx'
import ScrollWords from '../ui/ScrollWords.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

function SmallHeading({ children }) {
  return <p className="font-mono text-[12px] uppercase tracking-wider text-muted">{children}</p>
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((tag) => (
        <li key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
          {tag}
        </li>
      ))}
    </ul>
  )
}

function IconBadge({ name, large = false }) {
  return (
    <span
      className={`grid place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
        large ? 'h-12 w-12' : 'h-10 w-10'
      }`}
    >
      <Icon name={name} size={large ? 24 : 20} />
    </span>
  )
}

// The big tile: icon, title, text, a live pipeline diagram and tags
function FeaturedSkill({ item }) {
  return (
    <SpotlightCard className="group flex h-full flex-col p-7 sm:p-8">
      <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <IconBadge name={item.icon} large />
        <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
          Main focus
        </span>
      </div>
      <h3 className="relative mt-8 font-display text-[clamp(26px,2.6vw,36px)] font-semibold leading-tight tracking-tight">{item.title}</h3>
      <p className="relative mt-3 max-w-[48ch] text-[15px] leading-relaxed text-muted">{item.text}</p>
      <div className="relative mt-auto pt-8">
        <Pipeline steps={item.flow} />
        <div className="mt-4">
          <Tags items={item.tags} />
        </div>
      </div>
    </SpotlightCard>
  )
}

// A normal tile: icon, title, text and tags
function SkillTile({ item }) {
  return (
    <SpotlightCard className="group flex h-full flex-col p-6">
      <IconBadge name={item.icon} />
      <h3 className="mt-6 font-display text-[19px] font-medium leading-tight tracking-tight">{item.title}</h3>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{item.text}</p>
      <div className="mt-5">
        <Tags items={item.tags} />
      </div>
    </SpotlightCard>
  )
}

export default function About() {
  return (
    <section id="about" className="page-container py-[clamp(56px,7vw,100px)]">
      <SectionLabel number="01">About</SectionLabel>

      <ScrollWords
        text={about.text}
        className="mt-8 max-w-[34ch] font-display text-[clamp(24px,3vw,42px)] font-medium leading-[1.15] tracking-[-0.02em] md:mt-10"
      />

      {/* story + principles */}
      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          <SmallHeading>My story</SmallHeading>
          <div className="mt-6 space-y-5 text-[16px] leading-relaxed text-fg/85">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <SmallHeading>How I work</SmallHeading>
          </Reveal>
          <ul className="mt-6 border-t border-line">
            {about.principles.map((item, index) => (
              <Reveal as="li" key={item.title} delay={0.08 * index} className="group grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6">
                <span className="font-mono text-[12px] text-accent">0{index + 1}</span>
                <span>
                  <span className="block font-display text-[20px] font-medium leading-tight tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{item.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {/* what I'm good at */}
      <div className="mt-14 md:mt-20">
        <Reveal>
          <SmallHeading>What I'm good at</SmallHeading>
        </Reveal>
        {/* bento grid: the featured skill is a big tile, the rest fill in around it */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.capabilities.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.08 * index}
              className={item.featured ? 'sm:col-span-2 lg:row-span-2' : ''}
            >
              {item.featured ? <FeaturedSkill item={item} /> : <SkillTile item={item} />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
