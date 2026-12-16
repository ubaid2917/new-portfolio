/*
  SectionLabel
  Small monospace label at the top of a section, e.g. "[02] — Selected work".
*/
import Reveal from './Reveal.jsx'

export default function SectionLabel({ number, children, className = '' }) {
  return (
    <Reveal className={`flex items-center gap-4 font-mono text-[12px] uppercase tracking-wider text-muted ${className}`}>
      <span className="text-accent">[{number}]</span>
      <span className="h-px w-10 bg-line" />
      <span>{children}</span>
    </Reveal>
  )
}
