# Ubaid Naeem — Portfolio

Personal portfolio built with React, Vite, Tailwind CSS v4, Motion and Lenis.
Dark editorial design: name-reveal intro, custom cursor, a live replay of the AI report pipeline in the hero, scroll-lit text,
a horizontal project gallery with animated system pipelines, and a velocity marquee.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Project structure

```
src/
├── main.jsx                 Entry point
├── App.jsx                  Puts the sections together, top to bottom
├── data/
│   └── content.js           ALL text: hero, about, projects, websites, experience, skills, contact
├── styles/
│   └── index.css            Colours, fonts (@theme), the page-container utility, effects
├── lib/
│   └── motion.js            Shared animation curves (easeOut, easeInOut)
├── hooks/
│   └── useSmoothScroll.js   Lenis smooth scrolling
└── components/
    ├── effects/             Preloader (name intro, once per visit), Cursor (custom cursor)
    ├── forms/               WhatsAppForm (contact form that sends via WhatsApp)
    ├── layout/              Navbar, Footer
    ├── sections/            Hero, About, Projects, Websites, Experience, Skills, Contact
    └── ui/                  Reusable pieces: Reveal, Magnetic, ScrambleText, ScrollWords,
                             Pipeline (animated system diagram), SectionLabel,
                             SectionTitle (big section heading), Highlight,
                             SpotlightCard (card with mouse-following glow), Icon,
                             AiPipelineDemo (animated AI report card in the hero)
```

## Conventions

- **Page width** → wrap content in `className="page-container"` (centred, max 1440px, side padding)
- **Animation timing** → import `easeOut` / `easeInOut` from `src/lib/motion.js`; don't hard-code curves
- **Section headings** → `<SectionLabel number="04">Experience</SectionLabel>` then `<SectionTitle lines={[...]} />`
- **Text** → never in components; add it to `src/data/content.js`

## Common edits

- **Change any text** → `src/data/content.js`
- **Project pipeline steps** → `flow` of each project in `content.js`
- **Cursor label on an element** → add `data-cursor="Text"` to it
- **Colours or fonts** → `@theme` block in `src/styles/index.css`
- **Add a section** → create it in `components/sections/` and add it to `App.jsx`
- **WhatsApp number** → `whatsappNumber` at the top of `content.js` (used by every WhatsApp link and the form)
- **Contact form topics / wording** → `contact.form` in `content.js`
- **Hero AI pipeline card (steps, sample text, floating badges)** → `aiDemo` in `content.js`
- **"What I'm good at" tiles** → `about.capabilities` in `content.js` (`featured: true` = big tile)
- **AI badge on a project** → add `ai: true` to that project in `content.js`
- **See the intro loader again** → it plays once per tab; open the site in a new tab
