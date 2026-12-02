export const links = {
  email: 'ubaid29170@gmail.com',
  linkedin: 'https://linkedin.com/in/ubaidnaeem',
  github: 'https://github.com/ubaid2917',
  site: 'https://ubaidev.com',
  // WhatsApp: country code + number, no +, spaces or leading 0 (e.g. 923001234567)
  whatsapp: 'https://wa.me/923325831172?text=' + encodeURIComponent('Hi Ubaid, I saw your portfolio and would like to chat.'),
}

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Masjidal',
    period: 'May 2026 — Present',
    blurb: 'Online donation platform for mosques and charitable causes.',
    points: [
      'Build and maintain backend donation workflows with NestJS and MySQL.',
      'Develop React components with Context API and Bootstrap; fix styling and UI bugs.',
      'Implemented email delivery with Mailgun and wired API integrations end-to-end.',
    ],
    stack: ['NestJS', 'MySQL', 'React', 'Mailgun'],
  },
  {
    role: 'Backend Developer',
    company: 'Sync Scrum',
    period: 'Dec 2025 — Apr 2026',
    blurb: 'AI-assisted assessment and reporting products.',
    points: [
      "Integrated OpenAI's API to generate personalized psychology reports from assessment answers.",
      'Queued generation with BullMQ and automated delivery by email via Mailtrap.',
      'Shipped features on Supabase and ImageKit; hands-on with AWS ALB, API Gateway, Lambda and SES.',
    ],
    stack: ['OpenAI', 'BullMQ', 'Supabase', 'AWS'],
  },
  {
    role: 'Backend Node.js Developer',
    company: 'Rocco Video',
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
    role: 'Backend Node.js Developer',
    company: 'Wolf Techs',
    period: 'Oct 2023 — Sep 2024',
    blurb: 'E-commerce platform — solo backend developer.',
    points: [
      'Integrated Stripe and PayFast with webhooks for real-time payment confirmation.',
      'Real-time order tracking via Leopard Courier API and WhatsApp Business notifications.',
      'Implemented role-based access control and owned the lifecycle through deployment.',
    ],
    stack: ['Node.js', 'Stripe', 'PayFast', 'RBAC'],
  },
]

export const projects = [
  {
    title: 'AI psychology report engine',
    where: 'Sync Scrum',
    problem: 'Turn raw assessment answers into a personal, readable report — without blocking the request.',
    how: 'OpenAI generation runs as BullMQ jobs; finished reports are emailed automatically.',
    stack: ['NestJS', 'OpenAI', 'BullMQ', 'Mailtrap'],
    flow: ['Answers', 'Queue', 'LLM', 'Email'],
  },
  {
    title: 'Payments & order tracking',
    where: 'Wolf Techs',
    problem: 'An online store needed trustworthy payments and customers who always know where their order is.',
    how: 'Stripe + PayFast webhooks confirm payments; courier API and WhatsApp keep buyers updated.',
    stack: ['Node.js', 'Stripe', 'PayFast', 'WhatsApp API'],
    flow: ['Checkout', 'Webhook', 'Courier', 'WhatsApp'],
  },
  {
    title: 'Redis caching layer',
    where: 'Rocco Video',
    problem: 'Hot endpoints were hitting the database on every request.',
    how: 'Cache-aside with Redis in front of SQL, plus hand-written queries where ORMs fell short.',
    stack: ['NestJS', 'Redis', 'PostgreSQL', 'TypeORM'],
    flow: ['Request', 'Redis', 'SQL', 'Response'],
  },
  {
    title: 'WhatsApp AI receptionist',
    where: 'Side project · in progress',
    problem: 'Local businesses miss customer messages after hours.',
    how: 'Meta Cloud API webhooks into a NestJS service that answers with an LLM.',
    stack: ['NestJS', 'Meta Cloud API', 'LLM'],
    flow: ['WhatsApp', 'Webhook', 'LLM', 'Reply'],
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
