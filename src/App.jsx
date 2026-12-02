import { useEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform,
  useInView, useReducedMotion, animate,
} from 'motion/react'
import { links, experience, projects, skills, education } from './data.js'

const nav = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]
const ease = [0.22, 1, 0.36, 1]
const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease },
}
const wrap = 'mx-auto max-w-[1240px] px-[max(5vw,16px)]'
const toolCount = skills.reduce((n, g) => n + g.items.length, 0)

/* ---------- small animated helpers ---------- */
function Magnetic({ children, className = '', ...rest }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 })
  const sy = useSpring(y, { stiffness: 220, damping: 15 })
  return (
    <motion.a
      {...rest}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.3)
        y.set((e.clientY - r.top - r.height / 2) * 0.4)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </motion.a>
  )
}

function CountUp({ to, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setV(to); return }
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: setV })
    return () => c.stop()
  }, [inView, to, reduce])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

function WordsIn({ text, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }} animate={inView ? { y: 0 } : { y: '110%' }}
            transition={{ duration: 0.7, ease, delay: i * 0.05 }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </h2>
  )
}

/* paragraph that reveals word by word; wrap key words in *stars* to highlight them */
function RevealText({ text, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean)
  let n = 0
  return (
    <p ref={ref}>
      {parts.map((part, pi) => {
        const hl = part.startsWith('*')
        const words = (hl ? part.slice(1, -1) : part).split(/(\s+)/)
        const nodes = words.map((w, wi) => {
          if (!w.trim()) return w
          const d = delay + n++ * 0.03
          return (
            <motion.span
              key={wi}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
              transition={{ duration: 0.5, ease, delay: d }}
            >
              {w}
            </motion.span>
          )
        })
        if (!hl) return <span key={pi}>{nodes}</span>
        return (
          <span key={pi} className="relative inline font-medium text-ink transition-colors hover:text-lime">
            {nodes}
            <motion.span
              aria-hidden
              className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left rounded bg-lime/70"
              initial={reduce ? false : { scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.6, ease, delay: delay + n * 0.03 + 0.2 }}
            />
          </span>
        )
      })}
    </p>
  )
}

function SectionHead({ kicker, title, children, onDark }) {
  return (
    <div className="mb-12 max-w-[64ch]">
      <motion.p {...reveal} className="mb-4 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-lime">
        <motion.span
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="h-px w-10 origin-left bg-lime"
        />
        {kicker}
      </motion.p>
      <WordsIn text={title} className="text-[clamp(32px,4.6vw,54px)] font-bold" />
      {children && <motion.p {...reveal} className={`mt-4 text-[17px] ${onDark ? 'text-white/75' : 'text-muted'}`}>{children}</motion.p>}
    </div>
  )
}

function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [big, setBig] = useState(false)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setOn(true)
    const m = (e) => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest?.('a,button,input,textarea')) }
    window.addEventListener('pointermove', m)
    return () => window.removeEventListener('pointermove', m)
  }, [])
  if (!on) return null
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      animate={{ width: big ? 46 : 14, height: big ? 46 : 14, opacity: 1 }}
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-lime mix-blend-difference"
    />
  )
}

const termScript = [
  { t: '$ curl -X POST :3000/donations \\', c: 'text-white' },
  { t: '    -d \'{"amount": 50, "cause": "masjid"}\'', c: 'text-white/70' },
  { t: '→ 201 Created', c: 'text-emerald-300' },
  { t: '{', c: 'text-white/80' },
  { t: '  "status": "queued",', c: 'text-mint' },
  { t: '  "receipt": "mailgun:sent",', c: 'text-mint' },
  { t: '  "cache": "redis:hit"', c: 'text-mint' },
  { t: '}', c: 'text-white/80' },
]

function Terminal() {
  const reduce = useReducedMotion()
  const full = termScript.map((l) => l.t)
  const [line, setLine] = useState(0)
  const [ch, setCh] = useState(0)
  useEffect(() => {
    if (reduce) { setLine(full.length); return }
    if (line >= full.length) {
      const t = setTimeout(() => { setLine(0); setCh(0) }, 3200)
      return () => clearTimeout(t)
    }
    const speed = line === 0 || line === 1 ? 28 : 12
    const t = setTimeout(() => {
      if (ch < full[line].length) setCh(ch + 1)
      else { setLine(line + 1); setCh(0) }
    }, ch === 0 && line > 1 ? 160 : speed)
    return () => clearTimeout(t)
  }, [line, ch, reduce])
  return (
    <div className="rounded-2xl border border-white/15 bg-panel shadow-2xl shadow-black/50 backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/50">ubaid@lahore — zsh</span>
      </div>
      <pre className="m-0 h-[214px] overflow-hidden px-4 py-3 font-mono text-[12.5px] leading-[1.7] sm:text-[13px]" aria-label="Example API request and JSON response">
        {termScript.map((l, i) => (
          <div key={i} className={`${l.c} whitespace-pre`}>
            {i < line ? l.t : i === line ? l.t.slice(0, ch) : ''}
            {i === Math.min(line, full.length - 1) && <span className="caret" />}
          </div>
        ))}
      </pre>
    </div>
  )
}

/* ---------- nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <motion.header
      initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-bg/80 backdrop-blur-md' : 'bg-transparent'}`}
    >
      <div className={`mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-[max(5vw,16px)] ${solid ? '' : 'border-b border-line/0'}`}>
        <a href="#top" className="group flex items-center gap-3 font-display text-[17px] font-bold">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-lime text-sm font-extrabold text-[#07110d] shadow-[0_0_0_5px_rgba(194,242,90,.12)] transition group-hover:shadow-[0_0_0_8px_rgba(194,242,90,.18)]">UN</span>
          <span>Ubaid Naeem</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.filter(([id]) => id !== 'contact').map(([id, label]) => (
            <a key={id} href={`#${id}`} className="group relative px-4 py-2 text-[15px] text-ink/80 transition hover:text-ink">
              {label}
              <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <Magnetic href="#contact" className="ml-3 inline-flex h-11 items-center gap-2 rounded-full border border-line bg-panel/40 px-5 text-[15px] font-medium transition-colors hover:border-lime hover:text-lime">
            Let's talk <span aria-hidden>↗</span>
          </Magnetic>
        </nav>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-b border-line bg-bg md:hidden">
            {nav.map(([id, label], i) => (
              <motion.a
                key={id} href={`#${id}`} onClick={() => setOpen(false)}
                initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="block px-[max(5vw,16px)] py-3 font-display text-lg"
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
      <div className="mx-auto max-w-[1240px] px-[max(5vw,16px)]"><div className="h-px bg-line" /></div>
      <motion.div style={{ scaleX: bar }} className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-lime" />
    </motion.header>
  )
}

/* ---------- hero orbit ---------- */
const chips = [
  { k: 'queue.process()', v: 'asynchronous', cls: 'left-[-4%] top-[18%]', d: 0 },
  { k: 'cache.hit', v: 'redis · warm', cls: 'right-[-6%] top-[10%]', d: 0.6 },
  { k: 'deploy.status', v: 'healthy', cls: 'right-[-2%] bottom-[16%]', d: 1.2 },
]
const orbiters = [
  { t: 'SQL', ring: 'outer', start: 20, dur: 38 },
  { t: 'API', ring: 'outer', start: 200, dur: 38 },
  { t: 'TS', ring: 'inner', start: 120, dur: 26 },
  { t: 'JS', ring: 'inner', start: 300, dur: 26 },
]

function Orbit({ px, py }) {
  const cx = useTransform(px, (v) => v * -18)
  const cy = useTransform(py, (v) => v * -18)
  const ox = useTransform(px, (v) => v * 8)
  const oy = useTransform(py, (v) => v * 8)
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[470px]">
      <div aria-hidden className="glow absolute inset-[-10%]" />
      <motion.div style={{ x: ox, y: oy }} className="absolute inset-0">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 1, ease }}
          className="absolute inset-0 rounded-full border border-lime/25"
        />
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1, rotate: 360 }}
          transition={{ scale: { delay: 0.45, duration: 1, ease }, opacity: { delay: 0.45 }, rotate: { duration: 90, repeat: Infinity, ease: 'linear' } }}
          className="absolute inset-[16%] rounded-full border border-dashed border-mint/30"
        />
        {[0, 1.3].map((d) => (
          <motion.div
            key={d} aria-hidden
            className="absolute inset-[31%] rounded-full border border-lime/40"
            animate={{ scale: [1, 2.1], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: 1.5 + d }}
          />
        ))}
        <motion.div
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.7, type: 'spring', stiffness: 160, damping: 16 }}
          className="absolute inset-[31%] grid place-items-center rounded-full border border-lime/45 bg-[radial-gradient(circle_at_50%_40%,#16261c,#0b130f_70%)] text-center shadow-[0_0_60px_-10px_rgba(194,242,90,.35)]"
        >
          <div>
            <p className="font-mono text-2xl font-semibold text-lime">&gt;_</p>
            <p className="mt-1 font-display text-[clamp(17px,2vw,20px)] font-bold">Backend</p>
            <p className="text-[12px] text-muted">first thinking</p>
          </div>
        </motion.div>
        {orbiters.map((o) => (
          <motion.div
            key={o.t} aria-hidden
            className={`absolute ${o.ring === 'outer' ? 'inset-0' : 'inset-[16%]'}`}
            initial={{ rotate: o.start, opacity: 0 }} animate={{ rotate: o.start + 360, opacity: 1 }}
            transition={{ rotate: { duration: o.dur, repeat: Infinity, ease: 'linear' }, opacity: { delay: 1.2 } }}
          >
            <motion.span
              className="absolute left-1/2 top-0 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-lime/40 bg-panel font-mono text-[11px] font-semibold text-lime shadow-[0_0_20px_-4px_rgba(194,242,90,.4)]"
              initial={{ rotate: -o.start }} animate={{ rotate: -o.start - 360 }}
              transition={{ duration: o.dur, repeat: Infinity, ease: 'linear' }}
            >
              {o.t}
            </motion.span>
          </motion.div>
        ))}
      </motion.div>
      {chips.map((c) => (
        <motion.div key={c.k} style={{ x: cx, y: cy }} className={`absolute z-10 ${c.cls}`}>
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 1.1 + c.d }, scale: { delay: 1.1 + c.d }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: c.d } }}
            className="rounded-xl border border-line bg-panel/85 px-3.5 py-2.5 font-mono text-[11.5px] leading-[1.6] shadow-xl shadow-black/40 backdrop-blur"
          >
            <p className="text-muted">{c.k}</p>
            <p className="font-semibold text-mint">{c.v}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

function Line({ children, delay, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '110%' }} animate={{ y: 0 }}
        transition={{ delay, duration: 0.9, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, 110])
  const yArt = useTransform(scrollYProgress, [0, 1], [0, -50])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(mx, { stiffness: 50, damping: 18 })
  const py = useSpring(my, { stiffness: 50, damping: 18 })
  const glow = useTransform([px, py], ([x, y]) => `radial-gradient(600px circle at ${30 + x * 60}% ${35 + y * 60}%, rgba(194,242,90,.07), transparent 65%)`)
  return (
    <section
      id="top" ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      className="gridbg relative overflow-hidden"
    >
      <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-lime/[0.05] blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-[max(5vw,16px)] pb-12 pt-32 md:min-h-[86vh] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:pt-36">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="mb-7 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-lime"
          >
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-lime" /></span>
            Available for ambitious products
          </motion.p>
          <h1 className="text-[clamp(40px,5.6vw,74px)] font-extrabold md:whitespace-nowrap" aria-label="I engineer the systems behind seamless products.">
            <span aria-hidden>
              <Line delay={0.25}>I engineer the</Line>
              <Line delay={0.4} className="outline-text cursor-default">systems behind</Line>
              <Line delay={0.55} className="serif text-[1.08em] text-lime">
                seamless products<motion.span className="inline-block text-ink" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.3, type: 'spring' }}>.</motion.span>
              </Line>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }} className="mt-7 max-w-[54ch] text-[17px] text-muted">
            Full Stack Developer specializing in Node.js, NestJS and React. I turn complex workflows into dependable APIs and focused digital experiences.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-9 flex flex-wrap gap-3">
            <Magnetic href="#projects" className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-lime px-7 font-display font-bold text-[#07110d] shadow-[0_10px_40px_-10px_rgba(194,242,90,.7)]">
              Explore my work <span className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5">↘</span>
            </Magnetic>
            <Magnetic href="#contact" className="inline-flex h-[52px] items-center gap-2.5 rounded-full border border-line bg-panel/40 px-7 font-display font-bold transition-colors hover:border-lime hover:text-lime">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              Contact me
            </Magnetic>
          </motion.div>
        </motion.div>
        <motion.div style={{ y: yArt }} className="px-6 sm:px-10">
          <Orbit px={px} py={py} />
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-[1240px] px-[max(5vw,16px)]">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 1.2, ease }} className="h-px origin-left bg-line" />
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-[13px] uppercase tracking-[0.12em] text-muted"
        >
          <span className="flex items-center gap-2">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            Lahore, Pakistan
          </span>
          <span><CountUp to={2.5} decimals={1} suffix="+" /> years building</span>
          <span>Node.js · React · Cloud</span>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- sections ---------- */
function About() {
  const pillars = [
    ['Payments & webhooks', 'Stripe, PayFast and reliable confirmation flows.'],
    ['Queues & async jobs', 'BullMQ pipelines for AI reports and email delivery.'],
    ['Speed & caching', 'Redis in front of SQL, raw queries when ORMs fall short.'],
    ['Interfaces', 'React components with Context API, Bootstrap and Tailwind.'],
  ]
  return (
    <section id="about" className="py-[clamp(72px,10vw,130px)]">
      <div className={`${wrap} grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`}>
        <div>
          <SectionHead kicker="about" title="I build the part users never see, and now the part they do." />
          <div className="space-y-4 text-[17px] text-muted">
            <RevealText text="I started as the *only backend developer* on an e-commerce platform and owned it *end to end*: payments, webhooks, courier tracking, WhatsApp notifications and role-based access." />
            <RevealText delay={0.4} text="Since then I have worked on video, AI-reporting and donation products. Today at *Masjidal* I work across *NestJS, MySQL and React*." />
          </div>
          <motion.div {...reveal} className="mt-8"><Terminal /></motion.div>
        </div>
        <div className="grid content-center gap-4 sm:grid-cols-2">
          {pillars.map(([t, d], i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
              }}
              className="runborder group relative rounded-2xl border border-line bg-panel p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-lime/10"
            >
              <span className="spot pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative mb-4 grid h-10 w-10 place-items-center rounded-xl bg-limesoft font-mono text-sm font-semibold text-lime transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-lime group-hover:text-[#07110d]">0{i + 1}</span>
              <h3 className="relative text-lg font-bold">{t}</h3>
              <p className="relative mt-1 text-[15px] text-muted">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <section id="experience" className="border-y border-line bg-panel py-[clamp(72px,10vw,130px)]">
      <div className={wrap}>
        <SectionHead kicker="experience" title="Where I've shipped">From a one-person backend to a product team. Each role added a new layer.</SectionHead>
        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-line md:left-[calc(30%+11px)]" aria-hidden />
          <motion.div style={{ scaleY: line }} className="absolute bottom-0 left-[11px] top-0 w-[3px] origin-top rounded bg-gradient-to-b from-mint to-lime md:left-[calc(30%+10.5px)]" aria-hidden />
          <ol className="space-y-14">
            {experience.map((job, i) => (
              <li key={job.company} className="relative grid gap-3 pl-10 md:grid-cols-[30%_minmax(0,1fr)] md:gap-0 md:pl-0">
                <motion.div {...reveal} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} className="md:pr-12 md:text-right">
                  <p className="whitespace-nowrap font-mono text-sm text-muted">{job.period}</p>
                  <p className="mt-1 font-display text-2xl font-bold">{job.company}</p>
                </motion.div>
                <motion.span
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-80px' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-lime bg-panel md:left-[30%]" aria-hidden
                >
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  {i === 0 && <span className="absolute inset-0 animate-ping rounded-full border-2 border-lime" />}
                </motion.span>
                <motion.div {...reveal} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="md:pl-12">
                  <h3 className="text-xl font-bold">{job.role}</h3>
                  <p className="mt-1 text-muted">{job.blurb}</p>
                  <ul className="mt-3 space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3"><span className="mt-[10px] h-1.5 w-1.5 shrink-0 rotate-45 bg-lime" />{p}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.stack.map((s) => <span key={s} className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[13px]">{s}</span>)}
                  </div>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Flow({ steps, big }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {steps.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className={`rounded-md border border-line bg-bg font-mono ${big ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-[13px]'}`}>{s}</span>
          {i < steps.length - 1 && <span className="flow-arrow text-lime" style={{ animationDelay: `${i * 0.25}s` }} aria-hidden>→</span>}
        </span>
      ))}
    </div>
  )
}

function ProjectCard({ p, i, onOpen }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })
  return (
    <motion.button
      layoutId={`card-${p.title}`}
      onClick={onOpen}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
        if (e.pointerType !== 'mouse') return
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 7)
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7)
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-6 text-left shadow-sm transition-shadow hover:shadow-2xl hover:shadow-lime/5"
    >
      <span className="spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="absolute right-5 top-5 font-display text-5xl font-bold text-line transition-colors group-hover:text-lime/25">0{i + 1}</span>
      <p className="relative font-mono text-[13px] font-semibold text-lime">{p.where}</p>
      <h3 className="relative mt-2 pr-14 text-2xl font-bold">{p.title}</h3>
      <p className="relative mt-3 flex-1 text-muted">{p.problem}</p>
      <div className="relative mt-5"><Flow steps={p.flow} /></div>
      <span className="relative mt-5 inline-flex items-center gap-1 font-bold">
        How it works <span className="transition group-hover:translate-x-1.5">→</span>
      </span>
    </motion.button>
  )
}

function Projects() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const p = projects.find((x) => x.title === open)
  return (
    <section id="projects" className="py-[clamp(72px,10vw,130px)]">
      <div className={wrap}>
        <SectionHead kicker="selected work" title="Problems I've solved">Production work from my roles, plus what I'm building on the side. Tap a card for the how.</SectionHead>
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((x, i) => (
            <motion.div
              key={x.title}
              initial={{ opacity: 0, y: 60, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease, delay: (i % 2) * 0.12 }}
            >
              <ProjectCard p={x} i={i} onOpen={() => setOpen(x.title)} />
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {p && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-bg/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              layoutId={`card-${p.title}`} role="dialog" aria-modal="true" aria-label={p.title}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[620px] overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl"
            >
              <div className="gridbg bg-bg2 px-7 py-6 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[13px] text-mint">{p.where}</p>
                    <h3 className="mt-2 text-3xl font-bold">{p.title}</h3>
                  </div>
                  <button onClick={() => setOpen(null)} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </div>
              </div>
              <div className="space-y-5 p-7">
                <div><p className="text-sm font-bold text-muted">Problem</p><p className="mt-1 text-[17px]">{p.problem}</p></div>
                <div><p className="text-sm font-bold text-muted">Approach</p><p className="mt-1 text-[17px]">{p.how}</p></div>
                <div><p className="mb-2 text-sm font-bold text-muted">Flow</p><Flow steps={p.flow} big /></div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {p.stack.map((s) => <span key={s} className="rounded-full bg-limesoft px-3 py-1 text-sm font-semibold">{s}</span>)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function Skills() {
  const all = skills.flatMap((g) => g.items)
  const half = Math.ceil(all.length / 2)
  const rows = [all.slice(0, half), all.slice(half)]
  return (
    <section id="skills" className="gridbg bg-bg2 overflow-hidden py-[clamp(72px,10vw,130px)] text-white">
      <div className={wrap}>
        <SectionHead kicker="toolbox" title="What I work with" onDark />
      </div>
      <div className="mb-14 space-y-3 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]" aria-hidden>
        {rows.map((r, ri) => (
          <div key={ri} className="flex">
            <div className={`mq flex shrink-0 gap-3 pr-3 ${ri ? 'rev' : ''}`}>
              {[...r, ...r, ...r, ...r].map((s, i) => (
                <span key={i} className={`whitespace-nowrap rounded-full px-5 py-2.5 font-display text-lg font-bold ${i % 5 === 2 ? 'bg-lime text-[#07110d]' : 'border border-line bg-panel'}`}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
        {skills.map((g, i) => (
          <motion.div
            key={g.group} {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }}
            whileHover={{ y: -6, borderColor: 'rgba(194,242,90,.35)' }}
            className="rounded-2xl border border-line bg-panel/60 p-5 backdrop-blur-sm"
          >
            <h3 className="text-lg font-bold">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s, j) => (
                <motion.li
                  key={s} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: 0.2 + j * 0.04 }}
                  className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[13px]"
                >
                  {s}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="py-[clamp(64px,8vw,110px)]">
      <div className={wrap}>
        <SectionHead kicker="education" title="Still learning, formally too" />
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <motion.div key={e.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} whileHover={{ y: -4 }} className="rounded-2xl border border-line bg-panel p-6">
              <p className="whitespace-nowrap font-mono text-sm text-lime">{e.period}</p>
              <h3 className="mt-2 text-xl font-bold">{e.title}</h3>
              <p className="mt-1 text-muted">{e.place}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const topics = ['Backend development', 'Full stack project', 'React / frontend work', 'API or database help', 'Hiring / full-time role', 'Something else']

function Contact() {
  const empty = { name: '', email: '', topic: topics[0], message: '' }
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState('')
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setSent(false) }
  const body = `Hi Ubaid,\n\n${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
  const mailto = `mailto:${links.email}?subject=${encodeURIComponent(`${form.topic} — ${form.name || 'portfolio enquiry'}`)}&body=${encodeURIComponent(body)}`
  const copy = async (what, text) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(''), 1800) } catch { setCopied('') }
  }
  const field = 'w-full rounded-xl border border-line bg-bg/70 px-4 text-[16px] text-ink placeholder:text-muted/60 transition focus:border-lime/70 focus:bg-bg focus:outline-none focus:ring-4 focus:ring-lime/10'
  const label = 'mb-2 block text-[14px] font-semibold text-ink/85'
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line bg-bg2 py-[clamp(72px,10vw,130px)]">
      <div aria-hidden className="gridbg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]" />
      <div className={`${wrap} relative grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`}>
        <div className="md:sticky md:top-28">
          <SectionHead kicker="contact" title="Let's build something reliable.">Hiring, freelancing or a backend question: my inbox is open.</SectionHead>
          <motion.div {...reveal} className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="break-all font-display text-xl font-bold">{links.email}</span>
              <button onClick={() => copy('email', links.email)} className="h-11 rounded-full border border-line px-4 text-sm font-semibold transition hover:border-lime hover:text-lime">
                <AnimatePresence mode="wait">
                  <motion.span key={copied === 'email' ? 'y' : 'n'} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="block">
                    {copied === 'email' ? 'Copied ✓' : 'Copy'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {[['LinkedIn', links.linkedin], ['GitHub', links.github], ['WhatsApp', links.whatsapp]].map(([l, h]) => (
                <Magnetic key={l} href={h} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center rounded-full border border-line bg-panel px-5 font-semibold transition-colors hover:border-lime hover:text-lime">{l} ↗</Magnetic>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); try { window.location.href = mailto } catch { /* sandboxed viewers block mailto */ } }}
          className="relative overflow-hidden rounded-[28px] border border-line bg-gradient-to-b from-panel2 to-panel p-6 shadow-2xl shadow-black/40 sm:p-8"
        >
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/[0.07] blur-2xl" />
          <div className="relative flex items-center justify-between border-b border-line pb-6">
            <h3 className="text-[22px] font-bold">Start a conversation</h3>
            <span className="font-mono text-[13px] text-lime">01</span>
          </div>

          <div className="relative mt-6 space-y-5">
            <div>
              <label htmlFor="c-name" className={label}>Your name</label>
              <input id="c-name" required autoComplete="name" placeholder="What should I call you?" className={`${field} h-[52px]`} value={form.name} onChange={set('name')} />
            </div>
            <div>
              <label htmlFor="c-email" className={label}>Email address</label>
              <input id="c-email" type="email" required autoComplete="email" placeholder="you@company.com" className={`${field} h-[52px]`} value={form.email} onChange={set('email')} />
            </div>
            <div>
              <label htmlFor="c-topic" className={label}>What can I help with?</label>
              <div className="relative">
                <select id="c-topic" className={`${field} h-[52px] cursor-pointer appearance-none pr-11`} value={form.topic} onChange={set('topic')}>
                  {topics.map((t) => <option key={t} value={t} className="bg-panel text-ink">{t}</option>)}
                </select>
                <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lime" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
              </div>
            </div>
            <div>
              <label htmlFor="c-msg" className={label}>Tell me about it</label>
              <textarea id="c-msg" required rows={6} placeholder="A short overview of the project, problem, or opportunity…" className={`${field} resize-y py-3.5`} value={form.message} onChange={set('message')} />
            </div>

            <motion.button
              type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
              className="shine group flex h-[56px] w-full items-center justify-center gap-3 rounded-full bg-lime font-display text-[16px] font-bold text-[#07110d] shadow-[0_12px_40px_-12px_rgba(194,242,90,.7)] transition hover:brightness-105"
            >
              Open email draft
              <svg className="transition group-hover:-translate-y-0.5 group-hover:translate-x-1" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>
            </motion.button>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-lime/25 bg-limesoft p-4 text-[14px]">
                    <p className="font-semibold text-lime">Draft ready.</p>
                    <p className="mt-1 text-muted">If your email app didn't open, use the button below or copy the message and send it to {links.email}.</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a href={mailto} className="inline-flex h-10 items-center rounded-full bg-lime px-4 text-[14px] font-semibold text-[#07110d]">Open email app</a>
                      <button type="button" onClick={() => copy('msg', `To: ${links.email}\nSubject: ${form.topic} — ${form.name}\n\n${body}`)} className="h-10 rounded-full border border-line px-4 text-[14px] font-semibold hover:border-lime">
                        {copied === 'msg' ? 'Copied ✓' : 'Copy message'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-center text-[13px] text-muted">Your details stay on your device. Submitting opens your email app.</p>
          </div>
        </motion.form>
      </div>
    </section>
  )
}

/* floating WhatsApp button: slides in after the hero, pulses, and shows a hint bubble once */
function ChatFab() {
  const [show, setShow] = useState(false)
  const [hint, setHint] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!show) return
    const a = setTimeout(() => setHint(true), 1200)
    const b = setTimeout(() => setHint(false), 6500)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -90 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="fixed bottom-6 right-6 z-[70] flex items-center gap-3"
        >
          <AnimatePresence>
            {hint && (
              <motion.span
                initial={{ opacity: 0, x: 16, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 16, scale: 0.9 }}
                className="hidden rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold shadow-xl sm:block"
              >
                Chat with me on WhatsApp 👋
              </motion.span>
            )}
          </AnimatePresence>
          <motion.a
            href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
            onMouseEnter={() => setHint(true)} onMouseLeave={() => setHint(false)}
            whileHover={{ scale: 1.1, rotate: 8 }} whileTap={{ scale: 0.92 }}
            className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,.6)]"
          >
            <span className="ring" aria-hidden /><span className="ring d2" aria-hidden />
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 9.44 9.45c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.3 11.3 0 0 0 5.36 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
            </svg>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <ChatFab />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-line bg-bg py-8 text-muted">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-3 text-sm`}>
          <span>© 2026 Ubaid Naeem · Lahore, Pakistan</span>
          <span className="font-mono text-[13px]">built with React · Tailwind · Motion</span>
        </div>
      </footer>
    </>
  )
}
