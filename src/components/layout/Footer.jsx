/*
  Footer
  Copyright, location and a back-to-top link.
*/
import { profile } from '../../data/content.js'

export default function Footer() {
  return (
    <footer className="page-container mt-[clamp(56px,7vw,100px)]">
      <div className="flex flex-col gap-3 border-t border-line py-8 font-mono text-[12px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
        <a href="#top" className="transition-colors hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
