/*
  content.js
  ------------------------------------------------------------
  Every piece of text on the site lives here.
  Edit this file to update the portfolio; no need to touch the components.
*/

export const profile = {
  name: 'Ubaid Naeem',
  role: 'Full Stack Developer',
  location: 'Lahore, Pakistan',
  currentCompany: 'Masjidal',
}

// WhatsApp: country code + number, no +, spaces or leading 0
export const whatsappNumber = '923027387925'

export const links = {
  email: 'ubaid29170@gmail.com',
  linkedin: 'https://linkedin.com/in/ubaidnaeem',
  github: 'https://github.com/ubaid2917',
  studio: 'https://ubaidev.com',
  whatsapp:
    `https://wa.me/${whatsappNumber}?text=` +
    encodeURIComponent('Hi Ubaid, I saw your portfolio and would like to chat.'),
}

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  role: 'Full stack developer',
  status: 'Available for work',
  greeting: "Hi, I'm Ubaid Naeem — full stack developer",
  // The big headline: one entry per line, *stars* = accent colour
  headline: ['I build', '*AI-powered*', 'products.'],
  intro:
    'I integrate LLMs like OpenAI into real production apps, from AI-generated reports to the job queues, Node.js and NestJS backends and React interfaces around them.',
  currently: 'Currently at Masjidal · BS Computer Science, VU',
  // Shown first and highlighted in the hero
  ai: ['OpenAI API', 'LLM integrations', 'AI-generated reports', 'AI job pipelines'],
  stack: ['Node.js', 'NestJS', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'AWS'],
  stats: [
    { value: '2.5+', label: 'Years in production' },
    { value: '04', label: 'Product teams' },
    { value: '03', label: 'Live client demos' },
  ],
}

// The animated card in the hero. It replays how the AI report engine
// I built at Sync Scrum works, step by step, then starts again.
export const aiDemo = {
  title: 'AI report engine',
  subtitle: 'NestJS · BullMQ · OpenAI',
  // Small tech badges floating around the card on large screens
  badges: ['OpenAI', 'BullMQ', 'NestJS', 'Redis'],
  doneMessage: 'Report delivered to inbox',
  steps: [
    { label: 'Answers received', detail: 'Assessment submitted' },
    { label: 'Job queued', detail: 'BullMQ · runs in background' },
    { label: 'Generating report', detail: 'OpenAI API', writesReport: true },
    { label: 'Report emailed', detail: 'Mailtrap · delivered' },
  ],
  // Example text that "types" during the generating step (illustration only)
  sampleReport:
    'Your answers show strong focus and a steady approach to stress. Here are three small habits to build on that this week…',
}

export const about = {
  // Big statement that lights up word by word while scrolling.
  // Words inside *stars* get the accent colour.
  text:
    "I care most about the parts users never see: *payments that confirm correctly,* queues that don't lose jobs and APIs that stay fast under load. Lately I've been building the *screens on top* as well.",
  story: [
    'I started as the only backend developer on an e-commerce platform, which meant owning everything: Stripe and PayFast payments, webhooks, courier tracking and WhatsApp notifications.',
    'At Rocco Video I learned to make things fast with Redis caching and hand-written SQL. At Sync Scrum I built AI reports with OpenAI and BullMQ. Today at Masjidal I work across NestJS, MySQL and React on an online donation platform.',
  ],
  principles: [
    { title: 'Reliability first', text: 'Webhooks, retries and queues, designed so nothing quietly fails.' },
    { title: 'Readable code', text: 'Small modules and clear names that the next developer can pick up fast.' },
    { title: 'Ship, then improve', text: 'Get a working version out, measure it, and make it better.' },
  ],
  // "What I'm good at". The `featured` one gets the big tile with a live diagram.
  // icon: a name from components/ui/Icon.jsx
  capabilities: [
    {
      title: 'AI integrations',
      text: 'OpenAI API in production: prompts that turn raw answers into personal reports, with every LLM call run as a background job so users never wait.',
      tags: ['OpenAI API', 'Prompt design', 'BullMQ', 'NestJS'],
      flow: ['Answers', 'Queue', 'OpenAI', 'Email'],
      icon: 'ai',
      featured: true,
    },
    {
      title: 'Payments & webhooks',
      text: 'Stripe and PayFast checkouts, with webhooks that confirm every payment in real time.',
      tags: ['Stripe', 'PayFast', 'Webhooks'],
      icon: 'card',
    },
    {
      title: 'Queues & async jobs',
      text: 'BullMQ pipelines for slow work like report generation and email delivery.',
      tags: ['BullMQ', 'Redis', 'Mailgun'],
      icon: 'queue',
    },
    {
      title: 'Speed & caching',
      text: 'Redis cache-aside in front of SQL, and hand-written queries where the ORM falls short.',
      tags: ['Redis', 'SQL', 'TypeORM'],
      icon: 'bolt',
    },
    {
      title: 'Interfaces',
      text: 'React screens with Context API, Tailwind and Bootstrap, like the donation flows at Masjidal.',
      tags: ['React', 'Tailwind', 'Bootstrap'],
      icon: 'layout',
    },
  ],
}

export const projects = [
  {
    title: 'AI psychology report engine',
    where: 'Sync Scrum',
    ai: true, // shows an "AI" badge on the card
    problem: 'Turn raw assessment answers into a personal, readable report without blocking the request.',
    how: 'OpenAI generation runs as BullMQ jobs, and finished reports are emailed to the user automatically.',
    flow: ['Answers', 'Queue', 'LLM', 'Email'],
    stack: ['NestJS', 'OpenAI', 'BullMQ', 'Mailtrap'],
  },
  {
    title: 'Payments & order tracking',
    where: 'Wolf Techs',
    problem: 'An online store needed trustworthy payments and customers who always know where their order is.',
    how: 'Stripe and PayFast webhooks confirm payments; the courier API and WhatsApp keep buyers updated.',
    flow: ['Checkout', 'Webhook', 'Courier', 'WhatsApp'],
    stack: ['Node.js', 'Stripe', 'PayFast', 'WhatsApp API'],
  },
  {
    title: 'Redis caching layer',
    where: 'Rocco Video',
    problem: 'Hot endpoints were hitting the database on every request.',
    how: 'Cache-aside with Redis in front of SQL, plus hand-written queries where the ORM fell short.',
    flow: ['Request', 'Redis', 'SQL', 'Response'],
    stack: ['NestJS', 'Redis', 'PostgreSQL', 'TypeORM'],
  },
  {
    title: 'WhatsApp AI receptionist',
    where: 'Side project · in progress',
    problem: 'Local businesses miss customer messages after hours.',
    how: 'Meta Cloud API webhooks feed a NestJS service that answers customers with an LLM.',
    flow: ['WhatsApp', 'Webhook', 'LLM', 'Reply'],
    stack: ['NestJS', 'Meta Cloud API', 'LLM'],
  },
]

export const websites = {
  intro: 'Demo websites for local businesses, designed and built under my studio, Ubaidev Studio.',
  items: [
    {
      title: 'PearlCare Dental',
      type: 'Dental clinic',
      features: ['Treatments', 'Before / after slider', 'WhatsApp booking'],
      url: 'https://dental.ubaidev.com',
    },
    {
      title: 'MotionFix Physio',
      type: 'Physiotherapy clinic',
      features: ['Treatment plans', 'FAQ', 'Clinic or home-visit booking'],
      url: 'https://physio.ubaidev.com',
    },
    {
      title: 'Saffron Grill',
      type: 'Restaurant',
      features: ['44-dish menu & search', 'Cart page', 'Orders on WhatsApp'],
      url: 'https://food.ubaidev.com',
    },
  ],
}

export const experience = [
  {
    company: 'Masjidal',
    role: 'Full Stack Developer',
    period: 'May 2026 — Present',
    blurb: 'Online donation platform for mosques and charitable causes.',
    points: [
      'Build and maintain backend donation workflows with NestJS and MySQL.',
      'Develop React components with Context API and Bootstrap; fix styling and UI bugs.',
      'Implemented email delivery with Mailgun and wired API integrations end to end.',
    ],
    stack: ['NestJS', 'MySQL', 'React', 'Mailgun'],
  },
  {
    company: 'Sync Scrum',
    role: 'Backend Developer',
    period: 'Dec 2025 — Apr 2026',
    blurb: 'AI-assisted assessment and reporting products.',
    points: [
      "Integrated OpenAI's API to generate personalised psychology reports from assessment answers.",
      'Queued generation with BullMQ and automated delivery by email via Mailtrap.',
      'Shipped features on Supabase and ImageKit; hands-on with AWS ALB, API Gateway, Lambda and SES.',
    ],
    stack: ['OpenAI', 'BullMQ', 'Supabase', 'AWS'],
  },
  {
    company: 'Rocco Video',
    role: 'Backend Node.js Developer',
    period: 'Sep 2024 — Dec 2025',
    blurb: 'Video platform backends.',
    points: [
      'Added Redis as a caching layer to cut direct database hits and speed up API responses.',
      'Built NestJS backends with Sequelize and TypeORM for relational data models.',
      "Wrote raw SQL for complex queries where the ORM wasn't enough.",
    ],
    stack: ['NestJS', 'Redis', 'TypeORM', 'SQL'],
  },
  {
    company: 'Wolf Techs',
    role: 'Backend Node.js Developer',
    period: 'Oct 2023 — Sep 2024',
    blurb: 'E-commerce platform, as the solo backend developer.',
    points: [
      'Integrated Stripe and PayFast with webhooks for real-time payment confirmation.',
      'Real-time order tracking via the Leopard Courier API and WhatsApp Business notifications.',
      'Implemented role-based access control and owned the lifecycle through deployment.',
    ],
    stack: ['Node.js', 'Stripe', 'PayFast', 'RBAC'],
  },
]

export const skills = [
  { group: 'Backend & APIs', items: ['Node.js', 'NestJS', 'Express.js', 'TypeScript', 'REST APIs', 'WebSockets', 'BullMQ'] },
  { group: 'Frontend', items: ['React', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { group: 'ORM / ODM', items: ['TypeORM', 'Sequelize', 'Prisma', 'Mongoose'] },
  { group: 'Ops & monitoring', items: ['AWS', 'Prometheus', 'Grafana', 'Loki', 'Winston', 'Swagger', 'Git'] },
]

export const education = [
  { title: 'BS Computer Science', place: 'Virtual University of Pakistan', period: '2023 — 2027' },
  { title: 'Diploma in Information Technology', place: 'Leader College of Science & Technology', period: '2024 — 2025' },
]

export const contact = {
  title: ["Let's build", 'something', '*reliable.*'],
  text: 'Hiring, freelancing or a backend question: my inbox is open.',
  form: {
    title: 'Send a message',
    note: 'Pressing send opens WhatsApp with your message ready. Nothing is stored on this site.',
    topics: ['Full-time role', 'Freelance project', 'Backend / API help', 'Something else'],
  },
}
