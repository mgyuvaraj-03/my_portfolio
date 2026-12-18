import React, { useEffect, useRef, useState } from 'react';
import heroDevImg from './assets/hero-dev-bright.webp';
import aboutDevImg from './assets/about-developer.webp';
import royalBariumImg from './assets/royal-barium-cover.webp';
import fraudDetectionImg from './assets/fraud-detection-cover.webp';
import contactConnectImg from './assets/contact-connect.webp';

/* ---------- Data (from resume — 100% preserved) ---------- */
const EMAIL = 'yuvarajminnal03@gmail.com';
const PHONE = '6305066162';
// TODO: replace these with your real profile URLs
const GITHUB_URL = 'https://github.com/';
const LINKEDIN_URL = 'https://www.linkedin.com/';

const skillAccentStyles = {
  purple: {
    border: 'from-purple via-pink to-blue',
    glow: 'hover:shadow-purple/25',
    icon: 'from-purple to-pink shadow-purple/40',
    tag: 'border-purple/40 bg-purple/20 text-[#E9D5FF]',
  },
  blue: {
    border: 'from-blue via-cyan to-purple',
    glow: 'hover:shadow-blue/25',
    icon: 'from-blue to-cyan shadow-blue/40',
    tag: 'border-blue/40 bg-blue/20 text-[#BFDBFE]',
  },
  emerald: {
    border: 'from-emerald via-cyan to-blue',
    glow: 'hover:shadow-emerald/25',
    icon: 'from-emerald to-cyan shadow-emerald/40',
    tag: 'border-emerald/40 bg-emerald/20 text-[#A7F3D0]',
  },
  orange: {
    border: 'from-orange via-yellow to-pink',
    glow: 'hover:shadow-orange/25',
    icon: 'from-orange to-yellow shadow-orange/40',
    tag: 'border-orange/40 bg-orange/20 text-[#FED7AA]',
  },
  pink: {
    border: 'from-pink via-purple to-orange',
    glow: 'hover:shadow-pink/25',
    icon: 'from-pink to-purple shadow-pink/40',
    tag: 'border-pink/40 bg-pink/20 text-[#FBCFE8]',
  },
  cyan: {
    border: 'from-cyan via-blue to-emerald',
    glow: 'hover:shadow-cyan/25',
    icon: 'from-cyan to-blue shadow-cyan/40',
    tag: 'border-cyan/40 bg-cyan/20 text-[#A5F3FC]',
  },
};

const skillGroups = [
  {
    title: 'Languages & Databases',
    icon: '⌨️',
    accent: 'purple',
    skills: ['C#', 'Python', 'JavaScript', 'SQL', 'PostgreSQL'],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    accent: 'blue',
    skills: ['React', 'Vite', 'HTML5', 'CSS3', 'Responsive Web Design'],
  },
  {
    title: 'Backend & APIs',
    icon: '⚙️',
    accent: 'emerald',
    skills: ['.NET Core', 'ASP.NET Core Web API', 'REST API Integration'],
  },
  {
    title: 'Cloud & Deployment',
    icon: '☁️',
    accent: 'orange',
    skills: ['AWS', 'Vercel', 'Render', 'Supabase'],
  },
  {
    title: 'Machine Learning',
    icon: '🤖',
    accent: 'pink',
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
      'Industrial operations illustration showing a rotary kiln, chemical tanks, and connected plant pipelines',
    borderGrad: 'from-cyan via-emerald to-orange',
    glowClass: 'hover:shadow-cyan/25',
    tagClass: 'text-yellow',
    bulletClass: 'text-cyan',
    badgeClass: 'border-cyan/40 bg-cyan/20 text-[#A5F3FC]',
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
    borderGrad: 'from-purple via-pink to-yellow',
    glowClass: 'hover:shadow-pink/25',
    tagClass: 'text-pink',
    bulletClass: 'text-pink',
    badgeClass: 'border-pink/40 bg-pink/20 text-[#FBCFE8]',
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
  'rounded-full bg-gradient-to-r from-pink via-purple to-cyan font-bold text-white shadow-lg shadow-purple/30 transition duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl hover:shadow-pink/30';

const secondaryBtnClass =
  'rounded-full border-2 border-cyan/60 bg-navy-card/80 font-bold text-white shadow-md backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-cyan hover:bg-cyan/15';

/* ---------- Helpers ---------- */
const Reveal = ({ children, className = '' }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const SectionTitle = ({ eyebrow, title, gradient = 'from-pink via-purple to-cyan' }) => (
  <div className="mb-12 text-center">
    <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan sm:text-sm">{eyebrow}</p>
    <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
    <div className={`mx-auto mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r ${gradient}`} />
  </div>
);

const Tag = ({ children, colorClass = 'border-purple/40 bg-purple/20 text-[#E9D5FF]' }) => (
  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${colorClass}`}>{children}</span>
);

/* ---------- App ---------- */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const navLinks = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];

  useEffect(() => {
    const ids = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-navy font-sans text-slate-100 antialiased">
      {/* ===== Navbar ===== */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="rounded-md text-xl font-extrabold tracking-tight text-white">
            Yuva
            <span className="bg-gradient-to-r from-cyan via-purple to-pink bg-clip-text text-transparent">
              Raj
            </span>
            <span className="text-yellow">.</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map(([label, href]) => {
              const id = href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={href}
                  href={href}
                  className={`relative rounded-md py-1 text-sm font-semibold transition ${
                    isActive ? 'text-cyan' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-pink via-purple to-cyan" />
                  )}
                </a>
              );
            })}
            <a href={`mailto:${EMAIL}`} className={`${primaryBtnClass} px-5 py-2 text-sm`}>
              Hire Me
            </a>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white transition hover:bg-white/15 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-navy/95 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="space-y-1">
              {navLinks.map(([label, href]) => {
                const isActive = activeSection === href.slice(1);
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2 font-medium transition ${
                      isActive ? 'bg-white/10 text-cyan' : 'text-slate-200 hover:bg-white/10 hover:text-cyan'
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => setMenuOpen(false)}
              className={`${primaryBtnClass} mt-3 block px-5 py-2.5 text-center text-sm`}
            >
              Hire Me
            </a>
          </div>
        )}
      </nav>

      {/* ===== Hero ===== */}
      <header
        id="top"
        className="relative overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-navy to-[#083344] pt-16"
      >
        <div className="animate-float-slow pointer-events-none absolute -top-24 left-6 h-96 w-96 rounded-full bg-purple/35 blur-3xl" />
        <div className="animate-float-delayed pointer-events-none absolute top-10 right-6 h-96 w-96 rounded-full bg-cyan/30 blur-3xl" />
        <div className="animate-float-slow pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-pink/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-1/4 h-56 w-56 rounded-full bg-orange/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-gradient-to-r from-purple/25 via-blue/25 to-cyan/25 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan shadow-lg shadow-cyan/10 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald" />
                Available for opportunities
              </p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Minnal Govindan{' '}
                <span className="animate-gradient bg-gradient-to-r from-yellow via-pink to-cyan bg-clip-text text-transparent">
                  Yuva Raj
                </span>
              </h1>
              <p className="mt-4 text-xl font-bold text-white sm:text-2xl">
                Full Stack Developer &nbsp;|&nbsp; .NET Backend Developer
              </p>
              <p className="mt-3 text-sm font-semibold tracking-wide text-cyan sm:text-base">
                C# &nbsp;|&nbsp; .NET Core &nbsp;|&nbsp; React &nbsp;|&nbsp; PostgreSQL &nbsp;|&nbsp; Python &nbsp;|&nbsp; AWS
              </p>
              <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-slate-200 lg:mx-0">
                MCA graduate building full-stack web applications and ML solutions — from an industrial operations
                management system with React &amp; C#/.NET Core to a BERT-powered fraud detector with 90%+ accuracy.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <a href="#projects" className={`${primaryBtnClass} px-7 py-3.5`}>
                  View My Work
                </a>
                <a href="#contact" className={`${secondaryBtnClass} px-7 py-3.5`}>
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="group rounded-3xl bg-gradient-to-br from-pink via-purple to-cyan p-[2px] shadow-2xl shadow-purple/30 transition duration-500 hover:-translate-y-1">
                <div className="overflow-hidden rounded-[22px] bg-navy-card">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={heroDevImg}
                      alt="Vibrant developer workspace illustration with code editor, API routes, and databases"
                      width="960"
                      height="720"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              ['6 mo', 'Freelance experience', 'from-pink to-orange', 'from-pink/40 to-orange/40'],
              ['90%+', 'ML model accuracy', 'from-cyan to-emerald', 'from-cyan/40 to-emerald/40'],
              ['2', 'Degrees · B.Sc & MCA', 'from-yellow to-pink', 'from-purple/40 to-pink/40'],
            ].map(([num, label, textGrad, borderGrad]) => (
              <div
                key={label}
                className={`rounded-2xl bg-gradient-to-br p-[1.5px] shadow-lg transition duration-300 hover:-translate-y-1 ${borderGrad}`}
              >
                <div className="h-full rounded-[14px] bg-navy-card/95 px-3 py-5 text-center backdrop-blur">
                  <p
                    className={`bg-gradient-to-r bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl ${textGrad}`}
                  >
                    {num}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-300 sm:text-xs">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main>
        {/* ===== About ===== */}
        <section
          id="about"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-navy via-[#1A1338] to-navy py-20"
        >
          <Reveal className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="About Me" title="Professional Summary" gradient="from-purple via-pink to-orange" />
            <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <div className="group mx-auto max-w-md rounded-3xl bg-gradient-to-br from-purple via-pink to-orange p-[2px] shadow-xl shadow-pink/20 lg:max-w-none">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-navy-card">
                    <img
                      src={aboutDevImg}
                      alt="Illustration of software engineering dashboards, workflow nodes, and system layers"
                      width="800"
                      height="600"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-7">
                <div className="rounded-3xl bg-gradient-to-br from-purple/50 via-blue/40 to-cyan/50 p-[1.5px] shadow-2xl shadow-purple/20">
                  <div className="rounded-[22px] bg-navy-card/95 p-8 backdrop-blur sm:p-10">
                    <p className="text-lg leading-relaxed text-white">
                      MCA graduate with six months of freelance software project experience and a web development
                      internship. Contributed to an industrial operations management portal involving role-based
                      dashboards, production and batch workflows, workforce allocation, equipment maintenance, and
                      inventory-related features.
                    </p>
                    <p className="mt-4 leading-relaxed text-slate-300">
                      Skills include React, JavaScript, C#, .NET Core, REST API integration, SQL/PostgreSQL, Python,
                      and AWS deployment workflows — alongside an NLP-based fraudulent job posting detection project
                      using BERT and data-balancing techniques. Seeking an entry-level Full Stack Developer or .NET
                      Backend Developer role.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ===== Skills ===== */}
        <section
          id="skills"
          className="scroll-mt-24 bg-gradient-to-b from-navy via-[#0D2137] to-navy py-20"
        >
          <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="What I Work With" title="Technical Skills" gradient="from-cyan via-blue to-purple" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((g) => {
                const styles = skillAccentStyles[g.accent];
                return (
                  <div
                    key={g.title}
                    className={`rounded-3xl bg-gradient-to-br p-[1.5px] shadow-xl transition duration-300 hover:-translate-y-1.5 ${styles.border} ${styles.glow}`}
                  >
                    <div className="h-full rounded-[22px] bg-navy-card/95 p-7 backdrop-blur">
                      <h3 className="mb-5 flex items-center gap-3.5 text-lg font-bold text-white">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-xl shadow-lg ${styles.icon}`}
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
                  </div>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* ===== Experience ===== */}
        <section
          id="experience"
          className="scroll-mt-24 bg-gradient-to-b from-navy via-[#0B2529] to-navy py-20"
        >
          <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="My Journey" title="Professional Experience" gradient="from-emerald via-cyan to-blue" />
            <div className="relative mx-auto max-w-3xl pl-6 sm:pl-8">
              <div className="absolute bottom-0 left-0 top-0 w-0.5 rounded-full bg-gradient-to-b from-emerald via-cyan to-pink" />
              {experience.map((job, idx) => (
                <div key={job.company} className="relative mb-10 last:mb-0">
                  <span
                    className={`absolute -left-[31px] top-2 h-4 w-4 rounded-full border-4 border-navy shadow-md sm:-left-[39px] ${
                      idx === 0 ? 'bg-emerald shadow-emerald/50' : 'bg-pink shadow-pink/50'
                    }`}
                  />
                  <div
                    className={`rounded-3xl bg-gradient-to-br p-[1.5px] shadow-xl transition duration-300 hover:-translate-y-1 ${
                      idx === 0 ? 'from-emerald/60 via-cyan/50 to-blue/50' : 'from-pink/60 via-purple/50 to-orange/50'
                    }`}
                  >
                    <div className="rounded-[22px] bg-navy-card/95 p-7 backdrop-blur">
                      <p className="text-xs font-bold uppercase tracking-widest text-yellow">{job.period}</p>
                      <h3 className="mt-2 text-xl font-bold text-white">{job.role}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3">
                        <p className="font-semibold text-cyan">{job.company}</p>
                        {job.link && (
                          <a
                            href={job.link}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full bg-gradient-to-r from-emerald to-cyan px-3 py-0.5 text-xs font-bold text-navy transition hover:brightness-110"
                          >
                            Live App ↗
                          </a>
                        )}
                      </div>
                      <ul className="mt-4 space-y-2.5 text-slate-300">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span className="mt-0.5 font-bold text-emerald">▹</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===== Projects ===== */}
        <section
          id="projects"
          className="scroll-mt-24 bg-gradient-to-b from-navy via-[#1E1B4B]/70 to-navy py-20"
        >
          <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Featured Work" title="Projects" gradient="from-orange via-pink to-purple" />
            <div className="grid gap-8 lg:grid-cols-2">
              {projects.map((p) => (
                <article
                  key={p.title}
                  className={`group rounded-3xl bg-gradient-to-br p-[2px] shadow-2xl transition duration-300 hover:-translate-y-1.5 ${p.borderGrad} ${p.glowClass}`}
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[22px] bg-navy-card">
                    <div className="aspect-video w-full overflow-hidden border-b border-white/10">
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        width="960"
                        height="540"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-8">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-bold uppercase tracking-widest ${p.tagClass}`}>{p.tag}</p>
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full bg-gradient-to-r from-cyan to-blue px-3.5 py-1 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                          >
                            Live App ↗
                          </a>
                        )}
                      </div>
                      <h3 className="mt-3 text-2xl font-bold text-white">{p.title}</h3>
                      <p className="mt-3 leading-relaxed text-slate-300">{p.description}</p>
                      <ul className="mt-4 flex-1 space-y-2 text-slate-300">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span className={`mt-0.5 font-bold ${p.bulletClass}`}>▹</span>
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
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===== Education & Certifications ===== */}
        <section
          id="education"
          className="scroll-mt-24 bg-gradient-to-b from-navy via-[#1E1633] to-navy py-20"
        >
          <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Background" title="Education & Certifications" gradient="from-purple via-yellow to-orange" />
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-5">
                <h3 className="text-xl font-bold text-white">🎓 Education</h3>
                {education.map((e) => (
                  <div
                    key={e.degree}
                    className="rounded-2xl bg-gradient-to-br from-purple/50 to-blue/50 p-[1.5px] shadow-lg transition duration-300 hover:-translate-y-0.5"
                  >
                    <div className="rounded-[14px] bg-navy-card/95 p-6">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="font-bold text-white">{e.degree}</h4>
                        <span className="rounded-full bg-gradient-to-r from-purple to-blue px-3 py-1 text-xs font-bold text-white">
                          {e.score}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-cyan">{e.school}</p>
                      <p className="text-sm text-slate-300">{e.period}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-5">
                <h3 className="text-xl font-bold text-white">🏅 Certifications</h3>
                {certifications.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-2xl bg-gradient-to-br from-orange/50 to-yellow/50 p-[1.5px] shadow-lg transition duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col items-start justify-between gap-2 rounded-[14px] bg-navy-card/95 p-5 sm:flex-row sm:items-center sm:gap-4">
                      <div className="min-w-0">
                        <h4 className="font-semibold text-white">{c.name}</h4>
                        <p className="text-sm text-slate-300">{c.issuer}</p>
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-orange/20 px-3 py-1 text-xs font-bold text-yellow">
                        {c.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ===== Contact ===== */}
        <section
          id="contact"
          className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#3B0764] via-[#1E1B4B] to-[#831843] py-20"
        >
          <div className="animate-float-slow pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-blue/30 blur-3xl" />
          <div className="animate-float-delayed pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-pink/30 blur-3xl" />

          <Reveal className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="What's Next?" title="Get In Touch" gradient="from-yellow via-pink to-cyan" />
            <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-cyan via-purple to-pink p-[2px] shadow-2xl shadow-pink/25">
              <div className="grid items-center gap-8 rounded-[22px] bg-navy-card/95 p-6 backdrop-blur-xl sm:p-10 md:grid-cols-12">
                <div className="min-w-0 md:col-span-5">
                  <div className="group mx-auto max-w-sm overflow-hidden rounded-2xl border border-white/15 bg-navy md:max-w-none">
                    <div className="aspect-[4/3] w-full">
                      <img
                        src={contactConnectImg}
                        alt="Vibrant 3D contact illustration with envelope and glowing gradient waves"
                        width="800"
                        height="600"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
                <div className="min-w-0 text-center md:col-span-7 md:text-left">
                  <p className="leading-relaxed text-slate-200">
                    I’m seeking an entry-level Full Stack Developer or .NET Backend Developer role where I can
                    contribute and grow. My inbox is always open — I’ll get back to you as soon as I can.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start">
                    <a href={`mailto:${EMAIL}`} className={`${primaryBtnClass} px-7 py-3`}>
                      Email Me
                    </a>
                    <a href={`tel:${PHONE}`} className={`${secondaryBtnClass} px-7 py-3`}>
                      Call {PHONE}
                    </a>
                  </div>
                  <div className="mt-7 space-y-1.5 break-words text-sm text-slate-300">
                    <p>📧 {EMAIL}</p>
                    <p>📱 +91 {PHONE}</p>
                    <p className="pt-2 flex flex-wrap justify-center gap-3 md:justify-start">
                      <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-purple/25 px-3.5 py-1 font-semibold text-[#E9D5FF] transition hover:bg-purple/40"
                      >
                        GitHub
                      </a>
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-cyan/25 px-3.5 py-1 font-semibold text-[#A5F3FC] transition hover:bg-cyan/40"
                      >
                        LinkedIn
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-navy py-8 text-center text-sm text-slate-300">
        <p>
          © {new Date().getFullYear()} Minnal Govindan Yuva Raj · Built with React &amp; Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
