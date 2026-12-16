/*
  Contact
  Big closing statement, the email address with a copy button and social links,
  next to a form that sends the visitor's message through WhatsApp.
*/
import { useState } from 'react'
import { motion } from 'motion/react'
import { contact, links } from '../../data/content.js'
import { easeOut } from '../../lib/motion.js'
import WhatsAppForm from '../forms/WhatsAppForm.jsx'
import Highlight from '../ui/Highlight.jsx'
import ScrambleText from '../ui/ScrambleText.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={`mailto:${links.email}`} className="font-display text-[clamp(22px,2.6vw,36px)] font-medium tracking-tight underline decoration-line underline-offset-8 transition-colors hover:decoration-accent">
        {links.email}
      </a>
      <button type="button" onClick={copy} className="font-mono text-[12px] uppercase tracking-wider text-muted transition-colors hover:text-fg">
        [{copied ? 'Copied ✓' : 'Copy'}]
      </button>
    </div>
  )
}

export default function Contact() {
  const socials = [
    ['WhatsApp', links.whatsapp],
    ['LinkedIn', links.linkedin],
    ['GitHub', links.github],
  ]

  return (
    <section id="contact" className="page-container relative pt-[clamp(32px,4vw,56px)]">
      {/* text and form sit side by side with a fixed gap, not pushed to opposite edges */}
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        {/* left: heading, intro, email and socials */}
        <div className="lg:max-w-[560px] lg:flex-1">
          <SectionLabel number="07">Contact</SectionLabel>

          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.1 }}
            className="mt-8 font-display text-[clamp(40px,6vw,96px)] font-semibold uppercase leading-[0.9] tracking-[-0.035em] [font-stretch:80%]"
          >
            {contact.title.map((line) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 1, ease: easeOut } } }}
                >
                  <Highlight text={line} className="text-accent" />
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <p className="mt-8 max-w-[40ch] text-[17px] leading-relaxed text-muted">{contact.text}</p>
          <div className="mt-6">
            <CopyEmail />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] uppercase tracking-wider">
            {socials.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-fg">
                <ScrambleText text={label} /> ↗
              </a>
            ))}
          </div>
        </div>

        {/* right: form that sends through WhatsApp */}
        <div className="lg:w-[500px] lg:shrink-0">
          <WhatsAppForm />
        </div>
      </div>
    </section>
  )
}
