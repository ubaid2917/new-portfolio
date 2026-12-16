/*
  Websites
  Live demo sites as big rows. On hover the row fills with the accent colour
  from the left, and the custom cursor says "Open".
*/
import { websites } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

function WebsiteRow({ site, index }) {
  const domain = site.url.replace('https://', '')

  return (
    <Reveal delay={0.06 * index}>
      <a
        href={site.url}
        target="_blank"
        rel="noreferrer"
        data-cursor="Open"
        className="group relative block overflow-hidden border-b border-line"
      >
        {/* accent fill that slides in on hover */}
        <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />

        <span className="relative grid items-center gap-3 px-1 py-6 transition-colors duration-500 group-hover:text-canvas md:grid-cols-12 md:gap-6 md:px-4 md:py-7">
          <span className="font-mono text-[12px] text-muted transition-colors group-hover:text-canvas md:col-span-1">0{index + 1}</span>
          <span className="font-display text-[clamp(26px,3vw,44px)] font-semibold uppercase leading-none tracking-[-0.03em] [font-stretch:80%] transition-transform duration-700 group-hover:translate-x-3 md:col-span-5">
            {site.title}
          </span>
          <span className="font-mono text-[12px] uppercase tracking-wider text-muted transition-colors group-hover:text-canvas md:col-span-4">
            {site.type} — {site.features.join(' · ')}
          </span>
          <span className="flex items-center justify-between gap-2 font-mono text-[12px] md:col-span-2 md:justify-end">
            <span className="md:hidden">{domain}</span>
            <span aria-hidden className="text-[22px] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
          </span>
        </span>
      </a>
    </Reveal>
  )
}

export default function Websites() {
  return (
    <section className="page-container py-[clamp(56px,7vw,100px)]">
      <div className="mb-10 grid gap-8 md:mb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel number="03">Websites</SectionLabel>
        </div>
        <Reveal as="p" className="max-w-[40ch] text-[17px] leading-relaxed text-muted md:col-span-7">
          {websites.intro} All live, open any of them.
        </Reveal>
      </div>

      <div className="border-t border-line">
        {websites.items.map((site, index) => (
          <WebsiteRow key={site.url} site={site} index={index} />
        ))}
      </div>
    </section>
  )
}
