# Minnal Govindan Yuva Raj — Portfolio

> Full Stack Developer | .NET Backend Developer · C# | .NET Core | React | PostgreSQL | Python | AWS

A modern, responsive personal portfolio website built with **React, Vite, and Tailwind CSS**.
It presents my professional summary, technical skills, work experience, featured projects,
education, certifications, and contact details — designed with a dark theme, smooth scrolling,
and a mobile-friendly layout.

![React](https://img.shields.io/badge/React-19.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)

---

## 👤 About Me

MCA graduate with six months of freelance software project experience and a web development
internship. Contributed to an industrial operations management portal involving role-based
dashboards, production and batch workflows, workforce allocation, equipment maintenance, and
inventory-related features.

Skills include React, JavaScript, C#, .NET Core, REST API integration, SQL/PostgreSQL, Python,
and AWS deployment workflows — alongside an NLP-based fraudulent job posting detection project
using BERT and data-balancing techniques. Seeking an entry-level Full Stack Developer or .NET
Backend Developer role.

- 📧 Email: [yuvarajminnal03@gmail.com](mailto:yuvarajminnal03@gmail.com)
- 📱 Phone: +91 6305066162
- 💻 GitHub: _add your link in `src/App.jsx`_
- 🔗 LinkedIn: _add your link in `src/App.jsx`_

---

## 🛠️ Technical Skills

| Category | Skills |
|---|---|
| **Languages** | C#, Python, JavaScript, SQL |
| **Frontend** | React, Vite, HTML5, CSS3, Responsive Web Design |
| **Backend & APIs** | .NET Core, ASP.NET Core Web API, REST API Integration |
| **Databases** | PostgreSQL, SQL |
| **Cloud & Deployment** | AWS, Vercel, Render, Supabase |
| **Machine Learning** | NLP, BERT, SMOTE, Generative Adversarial Networks (GANs) |
| **Tools** | Git, GitHub, Visual Studio Code, Google Colab |

---

## 💼 Experience

### Freelance Developer — Royal Barium Company · _Jun 2026 – Nov 2026_
Industrial Operations Management System ([Live App](https://royal-barium-company.vercel.app/login)):
- Contributed to an industrial operations management web application with role-based dashboards for Executive Admin, Operations & Workshop Manager, and Shift Supervisor
- Worked on React frontend features and C#/.NET Core application functionality, with REST API integration between frontend and backend components
- Contributed to operational workflows for production and batch tracking, worker allocation, duty scheduling, and equipment records
- Worked on machinery maintenance and repair tracking, stock and spare-parts management, follow-ups, reporting, and activity-monitoring features
- Helped translate production notes into digital requirements and map workflows across departments including Kiln, Leaching, and Dryer

### Web Development Intern — ApexPlanet Software Pvt. Ltd. · _Jun 2025 – Aug 2025_
- Created a responsive portfolio website using HTML, CSS, and JavaScript
- Built simple web application interfaces and applied responsive design practices for different screen sizes

---

## 🚀 Featured Projects

### Royal Barium — Industrial Operations Management System
An industrial operations management web application with role-based dashboards for production,
batch workflows, workforce allocation, equipment maintenance, and inventory tracking across
departments including Kiln, Leaching, and Dryer ([Live App](https://royal-barium-company.vercel.app/login)).
**Stack:** React · C# / .NET Core · ASP.NET Core Web API · REST APIs · PostgreSQL

### Fraudulent Job Posting Detection (Academic Project)
A machine-learning project to classify job postings using textual and contextual information.
Applied BERT for contextual text representation and SMOTE/GAN-based techniques to address class
imbalance, achieving **over 90% classification accuracy**.
**Stack:** Python · BERT · NLP · SMOTE · GANs

---

## 🎓 Education

| Degree | University | Period | Score |
|---|---|---|---|
| MCA — Master of Computer Applications | Mohan Babu University | Sep 2024 – May 2026 | GPA 7.89 |
| B.Sc. Computer Science | DR MGR University | Sep 2021 – Jun 2024 | GPA 7.28 |

## 🏅 Certifications

- **Introduction to Claude Cowork** — Claude Academy · Nov 30, 2026
- **Claude 101** — Claude Academy · Nov 23, 2026
- **AI Tools & Claude Workshop** — be10x · Nov 23, 2026
- **AI Fluency for Builders** — Claude Academy · Nov 19, 2026

---

## ✨ Features

- ⚛️ Single-page React app with component-based sections (hero, about, skills, experience, projects, education, contact)
- 🎨 Dark theme with indigo → cyan gradients and glassmorphism cards (Tailwind CSS v4)
- 📱 Fully responsive — sticky navbar with mobile hamburger menu
- 🧭 Smooth-scroll navigation with section anchors
- ⚡ Fast Vite production build (JS gzip ≈ 74 kB)
- 🚀 Ready-to-deploy EC2 package (Nginx) included in [`deploy/`](deploy/)

---

## 📁 Project Structure

```
Portfolio/
├── index.html              # Entry HTML (title: "Yuva Raj - Portfolio")
├── vite.config.js          # Vite + React SWC + Tailwind v4 plugin
├── package.json
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── main.jsx            # React root
│   ├── App.jsx             # All portfolio sections & resume data
│   └── index.css           # Tailwind import + base styles
├── deploy/                 # EC2 deployment package
│   ├── portfolio-dist.tar.gz
│   ├── portfolio.nginx.conf
│   ├── deploy-ec2.sh
│   └── DEPLOY-EC2.md       # Step-by-step EC2 guide
└── dist/                   # Production build output (generated)
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ (recommended LTS)
- npm

### Install & Run Locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default: http://localhost:5173).

### Build for Production

```bash
npm run build
```

Outputs the optimized site to `dist/`.

### Preview Production Build

```bash
npm run preview
```

---

## ☁️ Deployment (EC2)

A ready-made deployment package for an **Ubuntu EC2 instance with Nginx** is included
in [`deploy/`](deploy/):

1. Create/launch your Ubuntu EC2 instance and open port **80** in the Security Group
2. Upload the `deploy/` folder via `scp`
3. Run `./deploy-ec2.sh` on the instance
4. Visit `http://<your-ec2-public-ip>`

Full instructions: **[deploy/DEPLOY-EC2.md](deploy/DEPLOY-EC2.md)**

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| UI Library | React 19 |
| Build Tool | Vite 6 (`@vitejs/plugin-react-swc`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Language | JavaScript (JSX) |
| Server (EC2) | Nginx on Ubuntu |

---

## 📬 Contact

- **Minnal Govindan Yuva Raj** — Full Stack Developer | .NET Backend Developer
- 📧 yuvarajminnal03@gmail.com
- 📱 +91 6305066162

> _I'm seeking an entry-level Full Stack Developer or .NET Backend Developer role where I can contribute and grow. My inbox is always open._
