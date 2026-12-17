import React, { useState } from 'react';

/* ---------- Data (from resume) ---------- */
const EMAIL = 'yuvarajminnal03@gmail.com';
const PHONE = '6305066162';
// TODO: replace these with your real profile URLs
const GITHUB_URL = 'https://github.com/';
const LINKEDIN_URL = 'https://www.linkedin.com/';

const skillGroups = [
  {
    title: 'Languages & Databases',
    icon: '⌨️',
    skills: ['C#', 'Python', 'JavaScript', 'SQL', 'PostgreSQL'],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    skills: ['React', 'Vite', 'HTML5', 'CSS3', 'Responsive Web Design'],
  },
  {
    title: 'Backend & APIs',
    icon: '⚙️',
    skills: ['.NET Core', 'ASP.NET Core Web API', 'REST API Integration'],
  },
  {
    title: 'Cloud & Deployment',
    icon: '☁️',
    skills: ['AWS', 'Vercel', 'Render', 'Supabase'],
  },
  {
    title: 'Machine Learning',
    icon: '🤖',
    skills: ['NLP', 'BERT', 'SMOTE', 'Generative Adversarial Networks (GANs)'],
  },
  {
    title: 'Tools',
    icon: '🧰',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Google Colab'],
  },
];

const experience = [
  {
    role: 'Freelance Developer — Industrial Operations Management System',
    company: 'Royal Barium Company',
    period: 'June 2026 – November 2026',
    link: 'https://royal-barium-company.vercel.app/login',
    points: [
      'Contributed to an industrial operations management web application with role-based dashboards for Executive Admin, Operations & Workshop Manager, and Shift Supervisor.',
      'Worked on React frontend features and C#/.NET Core application functionality, with REST API integration between frontend and backend components.',
      'Contributed to operational workflows for production and batch tracking, worker allocation, duty scheduling, and equipment records.',
      'Worked on machinery maintenance and repair tracking, stock and spare-parts management, follow-ups, reporting, and activity-monitoring features.',
      'Helped translate production notes into digital requirements and map workflows across departments including Kiln, Leaching, and Dryer.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'ApexPlanet Software Pvt. Ltd.',
    period: 'June 2025 – August 2025',
    points: [
      'Created a responsive portfolio website using HTML, CSS, and JavaScript.',
      'Built simple web application interfaces and applied responsive design practices for different screen sizes.',
    ],
  },
];

const projects = [
  {
    title: 'Royal Barium — Industrial Operations Management System',
    tag: 'Freelance Project · Live Operations System',
    link: 'https://royal-barium-company.vercel.app/login',
    description:
      'An industrial operations management web application with role-based dashboards for production, batch workflows, workforce allocation, equipment maintenance, and inventory tracking across departments including Kiln, Leaching, and Dryer.',
    points: [
      'Role-based dashboards for Executive Admin, Operations & Workshop Manager, and Shift Supervisor',
      'React frontend integrated with C#/.NET Core backend via REST APIs',
      'Production & batch tracking, worker allocation, duty scheduling, maintenance, and spare-parts management',
    ],
    tech: ['React', 'C# / .NET Core', 'ASP.NET Core Web API', 'REST APIs', 'PostgreSQL'],
  },
  {
    title: 'Fraudulent Job Posting Detection',
    tag: 'Academic Project · Machine Learning',
    description:
      'A machine-learning project to classify job postings using textual and contextual information. Applied BERT for contextual text representation and SMOTE/GAN-based techniques to address class imbalance, achieving over 90% classification accuracy.',
    points: [
      'BERT for contextual text representation of job postings',
      'SMOTE & GAN-based techniques to address class imbalance',
      'Reported evaluation accuracy: over 90%',
    ],
    tech: ['Python', 'BERT', 'NLP', 'SMOTE', 'GANs'],
  },
];

const education = [
  {
    degree: 'MCA — Master of Computer Applications',
    school: 'Mohan Babu University',
    period: 'Sep 2024 – May 2026',
    score: 'GPA 7.89',
  },
  {
    degree: 'B.Sc. Computer Science',
    school: 'DR MGR University',
    period: 'Sep 2021 – Jun 2024',
    score: 'GPA 7.28',
  },
];

const certifications = [
  { name: 'Introduction to Claude Cowork', issuer: 'Claude Academy', date: 'Nov 30, 2026' },
  { name: 'Claude 101', issuer: 'Claude Academy', date: 'Nov 23, 2026' },
  { name: 'AI Tools & Claude Workshop', issuer: 'be10x', date: 'Nov 23, 2026' },
  { name: 'AI Fluency for Builders', issuer: 'Claude Academy', date: 'Nov 19, 2026' },
];

/* ---------- Small helpers ---------- */
const SectionTitle = ({ eyebrow, title }) => (
  <div className="mb-10 text-center">
    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">{eyebrow}</p>
    <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
  </div>
);

const Tag = ({ children }) => (
  <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-200">
    {children}
  </span>
);

/* ---------- App ---------- */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 antialiased">
      {/* ===== Navbar ===== */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="text-lg font-bold text-white">
            Yuva<span className="text-cyan-400">Raj</span>
            <span className="text-indigo-400">.</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-slate-300 transition hover:text-cyan-300">
                {label}
              </a>
            ))}
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Hire Me
            </a>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md p-2 text-slate-300 hover:bg-white/10 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 px-4 py-3 md:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-slate-200 hover:bg-white/10"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ===== Hero ===== */}
      <header id="top" className="relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
          <p className="mb-5 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Available for opportunities
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Minnal Govindan <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">Yuva Raj</span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 sm:text-2xl">
            Full Stack Developer &nbsp;|&nbsp; .NET Backend Developer
          </p>
          <p className="mt-3 text-sm font-medium tracking-wide text-slate-400 sm:text-base">
            C# &nbsp;|&nbsp; .NET Core &nbsp;|&nbsp; React &nbsp;|&nbsp; PostgreSQL &nbsp;|&nbsp; Python &nbsp;|&nbsp; AWS
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            MCA graduate building full-stack web applications and ML solutions — from an industrial operations
            management system with React &amp; C#/.NET Core to a BERT-powered fraud detector with 90%+ accuracy.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Get in Touch
            </a>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4">
            {[
              ['6 mo', 'Freelance experience'],
              ['90%+', 'ML model accuracy'],
              ['2', 'Degrees · B.Sc & MCA'],
            ].map(([num, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-5">
                <p className="text-2xl font-bold text-white sm:text-3xl">{num}</p>
                <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ===== About ===== */}
        <section id="about" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="About Me" title="Professional Summary" />
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center sm:p-10">
            <p className="text-lg leading-relaxed text-slate-300">
              MCA graduate with six months of freelance software project experience and a web development
              internship. Contributed to an industrial operations management portal involving role-based
              dashboards, production and batch workflows, workforce allocation, equipment maintenance, and
              inventory-related features.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              Skills include React, JavaScript, C#, .NET Core, REST API integration, SQL/PostgreSQL, Python,
              and AWS deployment workflows — alongside an NLP-based fraudulent job posting detection project
              using BERT and data-balancing techniques. Seeking an entry-level Full Stack Developer or .NET
              Backend Developer role.
            </p>
          </div>
        </section>

        {/* ===== Skills ===== */}
        <section id="skills" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="What I Work With" title="Technical Skills" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div
                key={g.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:border-indigo-400/40 hover:bg-indigo-400/5"
              >
                <h3 className="mb-5 flex items-center gap-3 text-lg font-bold text-white">
                  <span className="text-2xl">{g.icon}</span> {g.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Experience ===== */}
        <section id="experience" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="My Journey" title="Professional Experience" />
          <div className="relative mx-auto max-w-3xl border-l-2 border-white/10 pl-8">
            {experience.map((job) => (
              <div key={job.company} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-400" />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">{job.period}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{job.role}</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-medium text-indigo-300">{job.company}</p>
                    {job.link && (
                      <a
                        href={job.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium text-cyan-300 hover:underline"
                      >
                        Live App ↗
                      </a>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2.5 text-slate-300">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-0.5 text-cyan-400">▹</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Projects ===== */}
        <section id="projects" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="Featured Work" title="Projects" />
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.title}
                className="flex flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-8 transition hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">{p.tag}</p>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-cyan-300 hover:underline"
                    >
                      Live App ↗
                    </a>
                  )}
                </div>
                <h3 className="mt-3 text-2xl font-bold text-white">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{p.description}</p>
                <ul className="mt-4 flex-1 space-y-2 text-slate-400">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-0.5 text-indigo-400">▹</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===== Education & Certifications ===== */}
        <section id="education" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="Background" title="Education & Certifications" />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-white">🎓 Education</h3>
              {education.map((e) => (
                <div key={e.degree} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-bold text-white">{e.degree}</h4>
                    <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-300">
                      {e.score}
                    </span>
                  </div>
                  <p className="mt-1 text-indigo-300">{e.school}</p>
                  <p className="text-sm text-slate-400">{e.period}</p>
                </div>
              ))}
            </div>
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-white">🏅 Certifications</h3>
              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div>
                    <h4 className="font-semibold text-white">{c.name}</h4>
                    <p className="text-sm text-slate-400">{c.issuer}</p>
                  </div>
                  <span className="whitespace-nowrap text-sm text-cyan-300">{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section id="contact" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="What's Next?" title="Get In Touch" />
          <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center sm:p-10">
            <p className="text-slate-300">
              I’m seeking an entry-level Full Stack Developer or .NET Backend Developer role where I can
              contribute and grow. My inbox is always open — I’ll get back to you as soon as I can.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-7 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Email Me
              </a>
              <a
                href={`tel:${PHONE}`}
                className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Call {PHONE}
              </a>
            </div>
            <div className="mt-8 space-y-1.5 text-sm text-slate-400">
              <p>📧 {EMAIL}</p>
              <p>📱 +91 {PHONE}</p>
              <p className="pt-2">
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">
                  GitHub
                </a>
                {'  ·  '}
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        <p>
          © {new Date().getFullYear()} Minnal Govindan Yuva Raj · Built with React &amp; Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
