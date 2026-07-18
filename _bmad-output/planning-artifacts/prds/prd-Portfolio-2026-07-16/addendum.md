# Addendum: Portfolio Data & Design Tokens

This document contains seed data schemas and specific color tokens to guide development.

## 1. Design Tokens
- **Background Base:** `#0A0A0F` (Dark space gradient base)
- **Surface Cards:** `#13131A`
- **Card Glass Overlay:** `rgba(255, 255, 255, 0.04)`
- **Card Backdrop Blur:** `backdrop-blur-xl`
- **Borders:** `rgba(255, 255, 255, 0.08)` (Active hover gradient to `rgba(139, 92, 246, 0.4)`)
- **Primary Gradient:** `#6366F1` (Indigo-500) → `#A855F7` (Purple-500) → `#3B82F6` (Blue-500)
- **Accent Glows:** `#8B5CF6` (Purple) & `#3B82F6` (Blue)
- **Text Primary:** `#F5F5F7`
- **Text Muted:** `#9CA3AF`

## 2. Seed Data Schema (`types/index.ts`)

### 2.1 Project Interface
```typescript
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Full Stack' | 'Frontend' | 'UI/UX' | 'Packages';
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  features: string[];
  techStack: string[];
}
```

### 2.2 Skill Interface
```typescript
export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  percentage: number;
  yearsOfExp: number;
  iconName: string; // Lucide icon or React Icon identifier
}
```

### 2.3 Experience Interface
```typescript
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  techStack: string[];
  type: 'Freelance' | 'Internship' | 'Contribution';
}
```
