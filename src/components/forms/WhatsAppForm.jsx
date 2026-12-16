/*
  WhatsAppForm
  A compact contact form that sends through WhatsApp instead of a server.
  On submit it turns the fields into one tidy message, opens WhatsApp
  (app or web) with that message already typed, and copies it to the
  clipboard as a backup. The visitor only has to press send in WhatsApp.

  Animations: a light travels around the border, fields slide in one by
  one, labels turn accent on focus, the selected topic pill glides
  between options, and the success tick draws itself.
*/
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { contact, whatsappNumber } from '../../data/content.js'
import { easeOut } from '../../lib/motion.js'

const EMPTY_FORM = { name: '', reply: '', topic: contact.form.topics[0], message: '' }

/* ---------- message helpers ---------- */

// Turns the form into the text that lands in WhatsApp (*text* = bold there)
function buildMessage({ name, reply, topic, message }) {
  const details = [
    `*Name:* ${name.trim()}`,
    reply.trim() && `*Reply to:* ${reply.trim()}`, // optional field, skipped when empty
    `*Topic:* ${topic}`,
  ].filter(Boolean)

  // blocks are separated by a blank line
  return [
    'Hi Ubaid! 👋',
    details.join('\n'),
    `*Message:*\n${message.trim()}`,
    '— Sent from your portfolio',
  ].join('\n\n')
}

function whatsappLink(text) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/* ---------- animation settings ---------- */

// Fields appear one after another when the form scrolls into view
const listMotion = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}
const itemMotion = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
}
const swapMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.4, ease: easeOut },
}

/* ---------- small building blocks ---------- */

const inputClass =
  'w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-[14px] text-fg placeholder:text-muted/50 transition-[border-color,box-shadow] duration-300 hover:border-muted/40 focus:border-accent focus:shadow-[0_0_0_3px_rgb(143_140_255/0.15)] focus:outline-none'

// A label + input pair; the label lights up while its input is focused
function Field({ id, label, children }) {
  return (
    <motion.div variants={itemMotion} className="group">
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted transition-colors duration-300 group-focus-within:text-accent"
      >
        {label}
      </label>
      {children}
    </motion.div>
  )
}

function TopicPicker({ value, onChange }) {
  return (
    <motion.fieldset variants={itemMotion}>
      <legend className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">Topic</legend>
      <div className="flex flex-wrap gap-1.5">
        {contact.form.topics.map((topic) => {
          const selected = value === topic
          return (
            <motion.button
              key={topic}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(topic)}
              whileTap={{ scale: 0.94 }}
              className={`relative rounded-full border px-3 py-1.5 text-[12px] transition-colors duration-300 ${
                selected ? 'border-accent text-canvas' : 'border-line text-muted hover:border-muted/40 hover:text-fg'
              }`}
            >
              {/* one shared pill that glides to the selected topic */}
              {selected && (
                <motion.span
                  layoutId="topic-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{topic}</span>
            </motion.button>
          )
        })}
      </div>
    </motion.fieldset>
  )
}

function SentMessage({ link, copied, onReset }) {
  return (
    <motion.div key="sent" {...swapMotion} className="py-6 text-center">
      {/* tick that pops in and draws itself */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 16 }}
        className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.25, ease: easeOut }}
          />
        </svg>
      </motion.div>
      <p className="mt-4 font-display text-[20px] font-medium tracking-tight">WhatsApp is open</p>
      <p className="mx-auto mt-1.5 max-w-[34ch] text-[13px] text-muted">
        Your message is ready in the chat, just press send there.
        {copied && ' It is also copied, in case you need to paste it.'}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center rounded-full bg-accent px-4 text-[13px] font-medium text-canvas transition-transform hover:-translate-y-0.5"
        >
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={onReset}
          className="h-10 rounded-full border border-line px-4 text-[13px] transition-colors hover:border-accent hover:text-accent"
        >
          Write another
        </button>
      </div>
    </motion.div>
  )
}

/* ---------- the form ---------- */

export default function WhatsAppForm() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [sentLink, setSentLink] = useState('')
  const [copied, setCopied] = useState(false)

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const text = buildMessage(form)
    const link = whatsappLink(text)
    // Open WhatsApp first: browsers block new tabs that open after an await
    window.open(link, '_blank', 'noopener')
    setSentLink(link)
    setCopied(await copyToClipboard(text))
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    setSentLink('')
    setCopied(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: easeOut }}
      className="spin-border w-full max-w-[500px] rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <h3 className="font-display text-[18px] font-medium tracking-tight">{contact.form.title}</h3>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Online
        </span>
      </div>

      <AnimatePresence mode="wait">
        {sentLink ? (
          <SentMessage link={sentLink} copied={copied} onReset={reset} />
        ) : (
          <motion.form key="form" {...swapMotion} onSubmit={handleSubmit}>
            <motion.div
              variants={listMotion}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-4 space-y-3.5"
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field id="wa-name" label="Your name *">
                  <input id="wa-name" required autoComplete="name" placeholder="Ali Khan" className={inputClass} value={form.name} onChange={update('name')} />
                </Field>
                <Field id="wa-reply" label="Email or phone">
                  <input id="wa-reply" autoComplete="email" placeholder="So I can reply" className={inputClass} value={form.reply} onChange={update('reply')} />
                </Field>
              </div>

              <TopicPicker value={form.topic} onChange={(topic) => setForm({ ...form, topic })} />

              <Field id="wa-message" label="Message *">
                <textarea
                  id="wa-message"
                  required
                  rows={3}
                  placeholder="A few lines about the project or role…"
                  className={`${inputClass} resize-y`}
                  value={form.message}
                  onChange={update('message')}
                />
              </Field>

              <motion.button
                variants={itemMotion}
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-shine group flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-accent text-[14px] font-medium text-canvas shadow-[0_8px_24px_-10px_rgb(143_140_255/0.7)]"
              >
                <span className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                  <WhatsAppIcon />
                </span>
                Send on WhatsApp
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </motion.button>

              <motion.p variants={itemMotion} className="text-center text-[11px] text-muted">
                {contact.form.note}
              </motion.p>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 9.44 9.45c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.3 11.3 0 0 0 5.36 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
    </svg>
  )
}
