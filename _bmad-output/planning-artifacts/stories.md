# Sharded User Stories: Portfolio (Short Version)

This document maps the sharded stories for the lightweight, theme-toggle-capable personal developer portfolio.

---

## Epic 1: Layout, Themes & Scaffolding

### Story-1.1: Dependency Installation (next-themes)
- **Role:** As a Developer, I want to install `next-themes` and configure the theme provider.
- **Acceptance Criteria:**
  1. `next-themes` added to `package.json`.
  2. `src/components/layout/ThemeProvider.tsx` created and exports a client provider wrapper.
  3. `layout.tsx` wraps children in `ThemeProvider` with default theme `dark` and class attribute injection.
  4. Build compiles successfully.

### Story-1.2: Global Styles & Dark/Light Mode Variables
- **Role:** As a Visitor, I want colors to adjust cleanly when toggling modes.
- **Acceptance Criteria:**
  1. `globals.css` updated with color variables for light mode (`--background: #FAFAFA`, `--foreground: #111827`, soft shadow cards) and dark mode (`--background: #0A0A0F`, `--foreground: #F5F5F7`, glassy borders).
  2. Tailwind styles mapped to standard tailwind class properties.

### Story-1.3: Sticky Navbar with Theme Toggle
- **Role:** As a Visitor, I want a theme toggle button in the navbar to switch between dark and light modes.
- **Acceptance Criteria:**
  1. Navbar displays navigation links and a toggle switch or button (Sun/Moon icon).
  2. Clicking the toggle changes the theme class instantly, saving preferences in local storage.
  3. Mobile Sheet menu includes the theme toggle.
  4. Retired/Deleted components: `CursorGlow.tsx` and Lenis scroll instances.

### Story-1.4: Refactored Motion Wrappers
- **Role:** As a Visitor, I want sparse, fast animations.
- **Acceptance Criteria:**
  1. `FadeInWhenVisible.tsx` adjusted to limit delay and offset (`y: 20 → 0`, `duration: 0.4s`).
  2. `TiltCard.tsx` refactored to remove mouse tracking rotation, serving as a plain styled `div` instead.
  3. `prefers-reduced-motion` blocks animations automatically.

---

## Epic 2: Data Update & Sections Rendering

### Story-2.1: Real Resume Data Integration
- **Role:** As a Recruiter, I want to view Harmin's actual career details.
- **Acceptance Criteria:**
  1. `src/data/skills.ts` updated with MCA/BCA skills (React, Next.js, Redux, Node, Express, PostgreSQL, MongoDB, TS, Git, Postman).
  2. `src/data/experience.ts` updated with CypherChain Infotech, Internships, and Freelance history.
  3. `src/data/projects.ts` updated with 3 projects: SpendWithMe, Easy Chat, and RushGuard.

### Story-2.2: Home Page Sections Update
- **Role:** As a Visitor, I want to browse sections rendering updated content.
- **Acceptance Criteria:**
  1. Hero section typing loop cycles: Full Stack Developer, MERN Developer, React Developer.
  2. Skills Highlight renders updated skill listings.
  3. Experience renders the CypherChain and MCA history nodes.
  4. Achievements and Featured Projects show the new data.

---

## Epic 3: Projects Page, About & Contacts

### Story-3.1: Projects Filter & Modal Detailed View
- **Role:** As a Recruiter, I want to search and view detail modals for SpendWithMe, Easy Chat, and RushGuard.
- **Acceptance Criteria:**
  1. `/projects` displays category filters, search input, and cards.
  2. Project cards open a shadcn Dialog modal containing feature bullet points, tags, and code links.

### Story-3.2: About Bio & Tech Stack Grid
- **Role:** As a Visitor, I want to read bio journeys and verify competency progress bars.
- **Acceptance Criteria:**
  1. `/about` displays MCA (Kadi Sarva Vishwavidyalaya) and BCA (Charotar University, 9.34 CGPA) details.
  2. `/tech-stack` displays tab grids and animated progress bars matching the new skills schema.

### Story-3.3: validated Contact Form & API
- **Role:** As a Client, I want to send a validated message.
- **Acceptance Criteria:**
  1. Contact form enforces inputs via Zod + React Hook Form.
  2. Form submits to `/api/contact/route.ts` printing fields to server logs.
