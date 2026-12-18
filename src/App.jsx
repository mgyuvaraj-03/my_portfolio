import React, { useState } from 'react';
import heroWorkspaceImg from './assets/hero-workspace.webp';
import royalBariumImg from './assets/royal-barium-cover.webp';
import fraudDetectionImg from './assets/fraud-detection-cover.webp';

/* ---------- Data (from resume) ---------- */
const EMAIL = 'yuvarajminnal03@gmail.com';
const PHONE = '6305066162';
// TODO: replace these with your real profile URLs
const GITHUB_URL = 'https://github.com/';
const LINKEDIN_URL = 'https://www.linkedin.com/';

const skillAccentStyles = {
  violet: {
    card: 'border-violet/30 hover:border-violet/60',
    icon: 'border-violet/30 bg-violet/15',
    tag: 'border-violet/30 bg-violet/15 text-violet',
  },
  sky: {
    card: 'border-sky/30 hover:border-sky/60',
    icon: 'border-sky/30 bg-sky/15',
    tag: 'border-sky/30 bg-sky/15 text-sky',
  },
  mint: {
    card: 'border-mint/30 hover:border-mint/60',
    icon: 'border-mint/30 bg-mint/15',
    tag: 'border-mint/30 bg-mint/15 text-mint',
  },
  amber: {
    card: 'border-amber/30 hover:border-amber/60',
    icon: 'border-amber/30 bg-amber/15',
    tag: 'border-amber/30 bg-amber/15 text-amber',
  },
  rose: {
    card: 'border-rose/30 hover:border-rose/60',
    icon: 'border-rose/30 bg-rose/15',
    tag: 'border-rose/30 bg-rose/15 text-rose',
  },
  cyan: {
    card: 'border-cyan/30 hover:border-cyan/60',
    icon: 'border-cyan/30 bg-cyan/15',
    tag: 'border-cyan/30 bg-cyan/15 text-cyan',
  },
};

const skillGroups = [
  {
    title: 'Languages & Databases',
    icon: '⌨️',
    accent: 'violet',
    skills: ['C#', 'Python', 'JavaScript', 'SQL', 'PostgreSQL'],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    accent: 'sky',
    skills: ['React', 'Vite', 'HTML5', 'CSS3', 'Responsive Web Design'],
  },
  {
    title: 'Backend & APIs',
    icon: '⚙️',
    accent: 'mint',
    skills: ['.NET Core', 'ASP.NET Core Web API', 'REST API Integration'],
  },
  {
    title: 'Cloud & Deployment',
    icon: '☁️',
    accent: 'amber',
    skills: ['AWS', 'Vercel', 'Render', 'Supabase'],
  },
  {
    title: 'Machine Learning',
    icon: '🤖',
    accent: 'rose',
    skills: ['NLP', 'BERT', 'SMOTE', 'Generative Adversarial Networks (GANs)'],
  },
  {
    title: 'Tools',
    icon: '🧰',
    accent: 'cyan',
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
    image: royalBariumImg,
    imageAlt:
      'Industrial operations illustration showing a rotary kiln, chemical production tanks, and connected plant pipelines',
    cardClass: 'border-cyan/30 hover:border-amber/60',
    tagClass: 'text-amber',
    bulletClass: 'text-cyan',
    badgeClass: 'border-cyan/30 bg-cyan/15 text-cyan',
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
    image: fraudDetectionImg,
    imageAlt:
      'Conceptual illustration of a digital job listing card being scanned for suspicious patterns and fraud signals',
    cardClass: 'border-violet/30 hover:border-rose/60',
    tagClass: 'text-rose',
    bulletClass: 'text-violet',
    badgeClass: 'border-violet/30 bg-violet/15 text-violet',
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

const primaryBtnClass =
  'rounded-full bg-gradient-to-r from-violet to-cyan font-semibold text-canvas shadow-lg shadow-violet/20 transition hover:brightness-110';

const secondaryBtnClass =
  'rounded-full border border-border-subtle font-semibold text-text-primary transition hover:border-cyan/60 hover:bg-cyan/10';

/* ---------- Small helpers ---------- */
const SectionTitle = ({ eyebrow, title }) => (
  <div className="mb-10 text-center">
    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
    <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">{title}</h2>
    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-violet to-cyan" />
  </div>
);

const Tag = ({ children, colorClass = 'border-violet/30 bg-violet/15 text-violet' }) => (
  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${colorClass}`}>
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
    <div className="min-h-screen bg-canvas font-sans text-text-body antialiased">
      {/* ===== Navbar ===== */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="rounded-md text-lg font-bold text-text-primary">
            Yuva<span className="text-cyan">Raj</span>
            <span className="text-violet">.</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="rounded-md text-sm text-text-body transition hover:text-cyan">
                {label}
              </a>
            ))}
            <a href={`mailto:${EMAIL}`} className={`${primaryBtnClass} px-4 py-2 text-sm`}>
              Hire Me
            </a>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md p-2 text-text-body transition hover:bg-card hover:text-text-primary md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-border-subtle bg-canvas px-4 py-3 md:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-text-body transition hover:bg-card hover:text-cyan"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ===== Hero ===== */}
      <header id="top" className="relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-violet/15 blur-3xl" />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-cyan/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="mb-5 inline-block rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan">
                Available for opportunities
              </p>
              <h1 className="text-4xl font-extrabold leading-tight text-text-primary sm:text-5xl lg:text-6xl">
                Minnal Govindan{' '}
                <span className="bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent">
                  Yuva Raj
                </span>
              </h1>
              <p className="mt-4 text-xl text-text-primary sm:text-2xl">
                Full Stack Developer &nbsp;|&nbsp; .NET Backend Developer
              </p>
              <p className="mt-3 text-sm font-medium tracking-wide text-text-body sm:text-base">
                C# &nbsp;|&nbsp; .NET Core &nbsp;|&nbsp; React &nbsp;|&nbsp; PostgreSQL &nbsp;|&nbsp; Python &nbsp;|&nbsp; AWS
              </p>
              <p className="mx-auto mt-6 max-w-2xl text-text-body lg:mx-0">
                MCA graduate building full-stack web applications and ML solutions — from an industrial operations
                management system with React &amp; C#/.NET Core to a BERT-powered fraud detector with 90%+ accuracy.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <a href="#projects" className={`${primaryBtnClass} px-7 py-3`}>
                  View My Work
                </a>
                <a href="#contact" className={`${secondaryBtnClass} px-7 py-3`}>
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-violet/30 bg-card shadow-2xl shadow-violet/10">
                <div className="aspect-[4/3] w-full">
                  <img
                    src={heroWorkspaceImg}
                    alt=""
                    width="960"
                    height="720"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4">
            {[
              ['6 mo', 'Freelance experience', 'text-violet border-violet/25'],
              ['90%+', 'ML model accuracy', 'text-cyan border-cyan/25'],
              ['2', 'Degrees · B.Sc & MCA', 'text-mint border-mint/25'],
            ].map(([num, label, accent]) => (
              <div key={label} className={`rounded-2xl border bg-card px-3 py-5 text-center ${accent.split(' ')[1]}`}>
                <p className={`text-2xl font-bold sm:text-3xl ${accent.split(' ')[0]}`}>{num}</p>
                <p className="mt-1 text-[11px] text-text-body sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ===== About ===== */}
        <section id="about" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="About Me" title="Professional Summary" />
          <div className="mx-auto max-w-3xl rounded-3xl border border-border-subtle bg-card p-8 text-center sm:p-10">
            <p className="text-lg leading-relaxed text-text-primary">
              MCA graduate with six months of freelance software project experience and a web development
              internship. Contributed to an industrial operations management portal involving role-based
              dashboards, production and batch workflows, workforce allocation, equipment maintenance, and
              inventory-related features.
            </p>
            <p className="mt-4 leading-relaxed text-text-body">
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
            {skillGroups.map((g) => {
              const styles = skillAccentStyles[g.accent];
              return (
                <div
                  key={g.title}
                  className={`rounded-3xl border bg-card p-7 transition ${styles.card}`}
                >
                  <h3 className="mb-5 flex items-center gap-3 text-lg font-bold text-text-primary">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border text-xl ${styles.icon}`}
                      aria-hidden="true"
                    >
                      {g.icon}
                    </span>
                    {g.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <Tag key={s} colorClass={styles.tag}>
                        {s}
                      </Tag>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== Experience ===== */}
        <section id="experience" className="scroll-mt-24 py-16">
          <SectionTitle eyebrow="My Journey" title="Professional Experience" />
          <div className="relative mx-auto max-w-3xl border-l-2 border-mint/40 pl-8">
            {experience.map((job) => (
              <div key={job.company} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-canvas bg-mint" />
                <div className="rounded-3xl border border-mint/25 bg-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-mint">{job.period}</p>
                  <h3 className="mt-2 text-xl font-bold text-text-primary">{job.role}</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-medium text-text-primary/90">{job.company}</p>
                    {job.link && (
                      <a
                        href={job.link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-sm text-xs font-semibold text-mint transition hover:underline"
                      >
                        Live App ↗
                      </a>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2.5 text-text-body">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-0.5 text-mint">▹</span>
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
                className={`flex flex-col overflow-hidden rounded-3xl border bg-card transition ${p.cardClass}`}
              >
                <div className="aspect-video w-full overflow-hidden border-b border-border-subtle bg-canvas">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width="960"
                    height="540"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-xs font-semibold uppercase tracking-widest ${p.tagClass}`}>{p.tag}</p>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-sm text-xs font-semibold text-cyan transition hover:underline"
                      >
                        Live App ↗
                      </a>
                    )}
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-text-primary">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-text-body">{p.description}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-text-body">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className={`mt-0.5 ${p.bulletClass}`}>▹</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <Tag key={t} colorClass={p.badgeClass}>
                        {t}
                      </Tag>
                    ))}
                  </div>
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
              <h3 className="text-xl font-bold text-text-primary">🎓 Education</h3>
              {education.map((e) => (
                <div key={e.degree} className="rounded-2xl border border-violet/30 bg-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-bold text-text-primary">{e.degree}</h4>
                    <span className="rounded-full border border-violet/30 bg-violet/15 px-3 py-1 text-xs font-semibold text-violet">
                      {e.score}
                    </span>
                  </div>
                  <p className="mt-1 text-violet">{e.school}</p>
                  <p className="text-sm text-text-body">{e.period}</p>
                </div>
              ))}
            </div>
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-text-primary">🏅 Certifications</h3>
              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-amber/30 bg-card p-5"
                >
                  <div>
                    <h4 className="font-semibold text-text-primary">{c.name}</h4>
                    <p className="text-sm text-text-body">{c.issuer}</p>
                  </div>
                  <span className="whitespace-nowrap text-sm font-medium text-amber">{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section id="contact" className="relative scroll-mt-24 py-16">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 mx-auto h-64 max-w-2xl -translate-y-1/2 rounded-full bg-gradient-to-r from-violet/20 to-cyan/20 blur-3xl" />
          <div className="relative z-10">
            <SectionTitle eyebrow="What's Next?" title="Get In Touch" />
            <div className="mx-auto max-w-2xl rounded-3xl border border-border-subtle bg-card p-8 text-center sm:p-10">
              <p className="text-text-body">
                I’m seeking an entry-level Full Stack Developer or .NET Backend Developer role where I can
                contribute and grow. My inbox is always open — I’ll get back to you as soon as I can.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href={`mailto:${EMAIL}`} className={`${primaryBtnClass} px-7 py-3`}>
                  Email Me
                </a>
                <a href={`tel:${PHONE}`} className={`${secondaryBtnClass} px-7 py-3`}>
                  Call {PHONE}
                </a>
              </div>
              <div className="mt-8 space-y-1.5 text-sm text-text-body">
                <p>📧 {EMAIL}</p>
                <p>📱 +91 {PHONE}</p>
                <p className="pt-2">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm text-cyan transition hover:underline"
                  >
                    GitHub
                  </a>
                  {'  ·  '}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm text-cyan transition hover:underline"
                  >
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-subtle bg-canvas py-8 text-center text-sm text-text-body">
        <p>
          © {new Date().getFullYear()} Minnal Govindan Yuva Raj · Built with React &amp; Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
