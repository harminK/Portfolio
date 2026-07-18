---
title: Harmin Kalathiya Developer Portfolio (Short Version)
created: 2026-07-16
updated: 2026-07-16
status: draft
---

# PRD: Harmin Kalathiya Developer Portfolio (Short Version)

## 0. Document Purpose
This Product Requirements Document (PRD) defines the requirements for a professional personal portfolio website for Harmin Kalathiya, a Full Stack Developer (MERN + Next.js). It replaces the previous cinematic iteration with a clean-code, results-driven, highly optimized layout supporting dark/light mode toggle with simple animations.

## 1. Vision
To build a recruiter and client-ready portfolio website that demonstrates Harmin's engineering competence and project quality. The site must be clean, light on animations, fully responsive, and accessible. It integrates his actual resume data (education, internships, and core projects) and uses a dark/light mode toggle to align with professional corporate expectations.

## 2. Target User

### 2.1 Jobs To Be Done
- **Recruiters & Hiring Managers:** "I want to verify Harmin's MCA/BCA details, review his MERN/Next.js skills, and read features of SpendWithMe, Easy Chat, and RushGuard, then download his resume."
- **Clients:** "I want to assess Harmin's ability to build secure, backend-integrated web applications (like waiting room systems or real-time databases) and contact him via a validated form."

### 2.2 Non-Users (v1)
- Clients looking for visual animations/showcase reels over engineering skills.

### 2.3 Key User Journeys
- **UJ-1. Recruiter checks traffic systems experience.**
  - **Path:** Lands on `/`, clicks Projects link, searches for "RushGuard", clicks project card, reads modal list containing Redis rate limiting and circuit breakers, then downloads resume.

- **UJ-2. Visitor changes color scheme.**
  - **Path:** Lands on home page, notices sun/moon toggle switch in navbar, clicks toggle, page switches instantly from dark to light mode, persistent settings saved.

## 3. Glossary
- **RushGuard** — Traffic control and waiting room system project built with Next.js, Redis, and Upstash Redis.
- **next-themes** — Next.js theme provider saving user color preferences inside local storage to prevent layout shifts.

## 4. Features

### 4.1 Global Layout & Navigation
- **FR-1:** Sticky navbar containing navigation links, logo, and a Sun/Moon theme toggle button (persisted via `next-themes`).
- **FR-2:** Mobile drawer navigation using shadcn Sheet component.
- **FR-3:** Footer with social links (FaGithub, FaLinkedin, FaInstagram, Email) and resume trigger.
- **FR-4:** No custom cursor, no Lenis smooth scroll, no scroll progress bars, ensuring a standard browser-native interaction feel.

### 4.2 Home Page Sections
- **FR-5:** **Hero:** Left intro statement, typing loop cycling professional titles (Full Stack Developer, MERN Developer, React Developer), and right abstract graphic placeholder.
- **FR-6:** **About Preview:** Core bio summary (MCA/BCA pursue details, CypherChain experience) and "Read More" button linking to `/about`.
- **FR-7:** **Skills:** Grid showing Frontend, Backend, Databases, and Tools tags.
- **FR-8:** **Featured Projects:** Highlights 3 core projects (SpendWithMe, Easy Chat, RushGuard) with GitHub, live demo, and "View Details" trigger.
- **FR-9:** **Experience Timeline:** Displays roles (CypherChain Infotech, Internships, Freelance).
- **FR-10:** **Achievements:** Simple count counters.
- **FR-11:** **Testimonials & Contact CTA:** Client reviews and get-in-touch card.

### 4.3 About Page (`/about`)
- **FR-12:** Displays portrait, education details (MCA at Kadi Sarva Vishwavidyalaya, BCA with 9.34 CGPA at Charotar University), journey narrative, and strengths.

### 4.4 Projects Page (`/projects`)
- **FR-13:** Search bar and category filter matching projects.
- **FR-14:** Details modal dialog (shadcn Dialog) displaying features list, tech stack badges, and source links.

### 4.5 Tech Stack Page (`/tech-stack`)
- **FR-15:** Categorized tabs showing progress competency bars.

### 4.6 Contact Form (`/contact`)
- **FR-16:** Validated contact form using Zod and React Hook Form submitting payloads to `/api/contact`.

## 5. Non-Goals
- Custom mouse indicators or lag frames.
- Heavy parallax scrolls or particle screens.
- Database message tables.

## 6. MVP Scope
- Standard SPA with 6 sections/pages.
- Responsive breakpoints (`sm/md/lg/xl`).
- Zod contact validations.
- Dark/Light toggles.

## 7. Success Metrics
- Lighthouse Performance ≥ 90, SEO ≥ 95.
- Compilation build outputs clean static files.

## 8. Aesthetic and Theme
- **Dark Theme:** Near-black `#0A0A0F`, light text `#F5F5F7`, purple/blue gradients.
- **Light Theme:** White/gray `#FAFAFA`, dark text `#111827`, same gradients.
- **Animations:** Sparse scroll entry fades (opacity 0→1, y: 20→0, duration 0.4s). Simple hover scale (1.02) on cards/buttons.
