/*
  SectionTitle
  The big uppercase heading under a SectionLabel, e.g. "Where I've shipped".
  Pass each line as a separate item in `lines`.
*/
import Reveal from './Reveal.jsx'

export default function SectionTitle({ lines, className = '' }) {
  return (
    <Reveal
      as="h2"
      className={`font-display text-[clamp(34px,4.4vw,64px)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] [font-stretch:80%] ${className}`}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </Reveal>
  )
}
