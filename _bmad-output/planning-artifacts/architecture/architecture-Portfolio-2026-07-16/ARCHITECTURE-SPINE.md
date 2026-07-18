---
name: Portfolio
type: architecture-spine
purpose: build-substrate
altitude: feature
paradigm: NextJS-AppRouter-DarkLightThemes
scope: Professional Portfolio and Theme Configurations
status: draft
created: 2026-07-16
updated: 2026-07-16
binds:
  - FR-1
  - FR-4
  - FR-12
  - FR-16
---

# Architecture Spine — Portfolio (Short Version)

## Design Paradigm
Component-Driven Next.js App Router Architecture with persisted dark/light themes.
- **next-themes ThemeProvider:** Wraps the root layout to allow fast, flash-free toggling between `dark` and `light` themes by injecting class attributes on the `html` tag.
- **Native Browser Interaction:** No custom cursors, Lenis scroll, or dynamic particle listeners. Keeps interaction frames light, accessible, and fast.

## Invariants & Rules

### AD-1 — Sparse Animation Rule
- **Binds:** Framer Motion (`framer-motion`) instances.
- **Prevents:** Layout stutter, heavy animation frames, and accessibility violations.
- **Rule:** Animations are limited to opacity fades (`0 → 1`) and y-axis shifts (`20 → 0`) over 400ms. Card/Button hovers are limited to scale adjustments (`1.0 → 1.02`). Tilt interactions are completely deactivated. Animations must resolve to nothing if `prefers-reduced-motion` is active.

### AD-2 — Theme Color Tokens
- **Binds:** styling modules, globals.css.
- **Prevents:** Divergent color palettes across pages.
- **Rule:**
  - Dark mode background is `#0A0A0F`, text is `#F5F5F7`.
  - Light mode background is `#FAFAFA`, text is `#111827`.
  - Gradient accent matches `#6366F1 → #A855F7 → #3B82F6` across both modes.

```mermaid
graph TD
  Layout[app/layout.tsx] --> Providers[components/layout/Providers.tsx]
  Providers --> ThemeProvider[next-themes ThemeProvider]
  ThemeProvider --> TooltipProvider[shadcn TooltipProvider]
  Layout --> Navbar[components/layout/Navbar.tsx]
  Navbar --> ThemeToggle[ThemeToggle Switch]
  Layout --> PageView[Page Node Component]
```

## Consistency Conventions

| Concern | Convention |
| --- | --- |
| Naming | Files: kebab-case. Components: PascalCase. Hooks: camelCase starting with `use`. |
| Themes | Use tailwind classes like `bg-background text-foreground border-border` and dark variants (`dark:bg-background`) to maintain styling continuity. |

## Stack

| Name | Version |
| --- | --- |
| Next.js | 14.x+ |
| React | 18.x+ |
| TypeScript | 5.x+ |
| Tailwind CSS | 4.x |
| next-themes | latest |
| framer-motion | 11.x+ |
| react-hook-form | latest |
| zod | latest |

## Structural Seed

```text
src/
  app/
    layout.tsx        # Shell layout, imports ThemeProvider
    page.tsx          # Homepage rendering sections
    api/
      contact/
        route.ts      # Contact POST receiver
  components/
    layout/
      Navbar.tsx      # Navbar with theme toggle trigger
      Footer.tsx      # Clean footer layout
      Providers.tsx   # System providers wrapper
      ThemeProvider.tsx # next-themes setup
    motion/
      FadeInWhenVisible.tsx # 400ms fade/y-shift wrapper
```
