# Rudra Partap — Personal Portfolio Website

A futuristic, responsive **multi-page** personal portfolio website built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, and **GSAP** (via CDN) — no React, Angular, Vue, or CSS frameworks. Styled in a dark obsidian black and cyber crimson red palette with **Zen Dots**, **Chakra Petch**, and **Share Tech Mono** typography.

## Key Features

- **Cinematic Opening Intro (`index.html`)**: A ~6-second 4-scene GSAP and Canvas portal sequence featuring Rudra Partap's studio workstation photo (`assets/profile-hero.png`), glowing concentric rings, 3D warp-tunnel particles, kinetic typography, typed subtitle, optional Web Audio sound effects (muted by default with toggle), **Skip Intro**, and a smooth zoom-out **ENTER MY PORTFOLIO** transition. Plays once per browser session via `sessionStorage` and can be replayed anytime using **Replay Intro** in the footer (or by visiting `index.html?intro=1`).
- **True Multi-Page Architecture (9 HTML Pages)**: Separate linked pages with active navigation highlighting, a responsive mobile drawer, subtle page-transition curtains, and a consistent footer.
- **Dedicated Certifications Gallery (`certifications.html`)**: Displays all 7 original uploaded certificates grouped by organization (**Acmegrade**, **Infosys Springboard**, and **be10X**) with an organization filter, full-size responsive preview modal (`<dialog>`), and direct file downloads.
- **Interactive Modules**:
  - Category filter on the **Skills** page (without invented proficiency percentages).
  - Accessible `<dialog>` project details modal on the **Projects** page.
  - Honest client-side validated **Contact** form that prepares a `mailto:` draft and copyable message instead of faking backend email delivery.
  - One-page downloadable PDF resume (`assets/Rudra_Partap_Resume.pdf`).
  - Interactive Web Audio touch sound effects on taps, clicks, hovers, filters, and form inputs with a persistent Sound On/Off toggle.
  - Subtle 3D tilt hover cards, scroll progress indicator, ambient neural canvas, and `prefers-reduced-motion` support.

## File Structure

```text
.
├── index.html                   # Cinematic intro + Home page
├── about.html                   # About Me, focus areas & journey timeline
├── skills.html                  # Filterable technical skills (5 groups)
├── projects.html                # FitCoach, MessMate & StayEase + modal
├── experience.html              # Acmegrade Internship & Training Completion
├── certifications.html          # Dedicated gallery of 7 verified certificates
├── education.html               # BCA at Lovely Professional University
├── achievements.html            # State-Level Skating Champion 2019 + timeline
├── contact.html                 # Direct channels + validated draft form
├── style.css                    # Shared obsidian black / cyber crimson stylesheet
├── script.js                    # Modular GSAP animations & shared interactions
├── assets/
│   ├── profile-hero.png         # Main studio photo used in the cinematic intro
│   ├── profile.png              # Formal portrait used on Home & Achievements
│   ├── coding.png               # Workspace visual
│   ├── campus.png               # University campus visual
│   ├── fitcoach.png             # FitCoach fitness coaching showcase
│   ├── fitcoach.webp            # Compressed WebP FitCoach showcase
│   ├── project2.png             # MessMate crowd monitoring showcase
│   ├── project3.png             # StayEase hotel booking showcase
│   ├── skating.png              # Tandurust Punjab 2019 medal showcase
│   ├── Rudra_Partap_Resume.pdf  # One-page downloadable resume
│   └── certificates/
│       ├── acmegrade-training.png
│       ├── acmegrade-internship.png
│       ├── infosys-pyspark.png
│       ├── infosys-machine-learning.png
│       ├── infosys-iot.png
│       ├── infosys-data-science.png
│       └── be10x-ai-workshop.png
├── tests/
│   └── portfolio.test.ts        # Unit tests for pure logic helpers
└── vite.config.ts               # Multi-page static bundling configuration
```

## Running Locally

### Option 1: VS Code Live Server
1. Open this folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.
3. Navigate across all 9 pages directly.

### Option 2: Vite Dev Server
```bash
npm install
npm run dev
```

## Query Parameters (`index.html`)

- `?intro=1` — Forces the cinematic introduction to replay (even if already viewed this session).
- `?skip-intro=1` or `?autostart=1` — Skips straight to the Home page.
