"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  MapPin,
  Flame,
  Download,
  ArrowRight,
  Code,
  Layers,
  Activity,
  Database,
  Server,
  Boxes,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Smartphone,
  Coffee,
  Compass,
  BookOpen,
  ClipboardList,
  Paintbrush,
  Globe,
  Terminal,
  Zap,
  Heart,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { TiltCard } from "@/components/motion/TiltCard";

// Journey Data
const journeyMilestones = [
  {
    year: "2022",
    title: "BCA Startup",
    desc: "Learned C/C++, Java, and data structure fundamentals at Charotar University.",
    icon: <Code className="w-5 h-5 text-emerald-500" />,
  },
  {
    year: "2023",
    title: "Core Web Fundamentals",
    desc: "Mastered modern JavaScript (ES6+), semantic HTML5, and responsive styling systems.",
    icon: <Terminal className="w-5 h-5 text-teal-500" />,
  },
  {
    year: "2023",
    title: "React & Component Architecture",
    desc: "Learned hooks, state workflows, and building modular client applications.",
    icon: <Layers className="w-5 h-5 text-lime-500" />,
  },
  {
    year: "2024",
    title: "MERN Stack Systems",
    desc: "Constructed full-stack platforms like SpendWithMe (100+ active users) and Easy Chat.",
    icon: <Server className="w-5 h-5 text-emerald-500" />,
  },
  {
    year: "2024",
    title: "Next.js & TypeScript",
    desc: "Adopted App Router compilation targets, static page generators, and strict type safety.",
    icon: <Cpu className="w-5 h-5 text-teal-500" />,
  },
  {
    year: "2024",
    title: "Real-Time & Cache Systems",
    desc: "Implemented Upstash Redis and WebSockets inside waiting rooms like RushGuard.",
    icon: <Activity className="w-5 h-5 text-lime-500" />,
  },
  {
    year: "2025",
    title: "Agile Sprints & Internships",
    desc: "Delivered 5+ scalable production web applications at CypherChain Infotech.",
    icon: <Boxes className="w-5 h-5 text-emerald-500" />,
  },
  {
    year: "2025 - Present",
    title: "MCA Pursuits",
    desc: "Exploring advanced computer applications, AI automation, and database clusters.",
    icon: <GraduationCap className="w-5 h-5 text-teal-500" />,
  },
];

// Philosophy Data
const philosophies = [
  {
    title: "Clean Code",
    desc: "I write readable, structured TypeScript that is self-documenting and maintainable.",
    icon: <Code className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "User-Centered Design",
    desc: "I believe interfaces should be lightning-fast, accessible, and delight the user.",
    icon: <Smartphone className="w-6 h-6 text-teal-500" />,
  },
  {
    title: "Performance Matters",
    desc: "Optimization isn't an afterthought. Every byte, query index, and render cycle counts.",
    icon: <Zap className="w-6 h-6 text-lime-500" />,
  },
  {
    title: "Continuous Learning",
    desc: "Tech moves fast. I actively study technical updates, databases, and system layers.",
    icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
  },
];

// Technologies Data
const techStack = [
  { name: "React.js", desc: "Component architecture", icon: <Layers className="w-5 h-5 text-emerald-500" /> },
  { name: "Next.js", desc: "App Router & SSR builds", icon: <Cpu className="w-5 h-5 text-teal-500" /> },
  { name: "Node.js", desc: "Express server routing", icon: <Server className="w-5 h-5 text-lime-500" /> },
  { name: "Express.js", desc: "REST APIs & Middleware", icon: <Terminal className="w-5 h-5 text-emerald-500" /> },
  { name: "MongoDB", desc: "Mongoose database schemas", icon: <Database className="w-5 h-5 text-teal-500" /> },
  { name: "PostgreSQL", desc: "Relational database models", icon: <Database className="w-5 h-5 text-lime-500" /> },
  { name: "Prisma ORM", desc: "Type-safe database queries", icon: <Boxes className="w-5 h-5 text-emerald-500" /> },
  { name: "TypeScript", desc: "Strict static compilations", icon: <Code className="w-5 h-5 text-teal-500" /> },
  { name: "Tailwind CSS", desc: "Responsive utility styling", icon: <Smartphone className="w-5 h-5 text-lime-500" /> },
  { name: "Socket.io", desc: "Bidirectional real-time feeds", icon: <Activity className="w-5 h-5 text-emerald-500" /> },
  { name: "Redis", desc: "Upstash queue rate-limits", icon: <Zap className="w-5 h-5 text-teal-500" /> },
  { name: "Git & GitHub", desc: "Branching workflows & CI", icon: <Globe className="w-5 h-5 text-lime-500" /> },
];

// Workflow Data
const workflowSteps = [
  { step: "01", title: "Discover", desc: "Analyze needs & user profiles.", icon: <Compass className="w-5 h-5 text-emerald-500" /> },
  { step: "02", title: "Plan", desc: "Structure PRD specs & schemas.", icon: <ClipboardList className="w-5 h-5 text-teal-500" /> },
  { step: "03", title: "Design", desc: "Mock clean responsive wires.", icon: <Paintbrush className="w-5 h-5 text-lime-500" /> },
  { step: "04", title: "Develop", desc: "Write modular client/server code.", icon: <Code className="w-5 h-5 text-emerald-500" /> },
  { step: "05", title: "Test", desc: "Compile pass & validator runs.", icon: <ShieldCheck className="w-5 h-5 text-teal-500" /> },
  { step: "06", title: "Deploy", desc: "Ship static assets & clusters.", icon: <Globe className="w-5 h-5 text-lime-500" /> },
];

// Drivers Data
const coreDrivers = [
  {
    title: "Solving Complex Problems",
    desc: "Nothing is more satisfying than tracing latency issues, setting up multi-stage task queues, or modeling database indexes to save execution seconds.",
    icon: <Cpu className="w-8 h-8 text-emerald-500 mb-4" />,
  },
  {
    title: "Learning New Tech",
    desc: "I constantly seek to broaden my technical horizon, studying server-side frameworks, relational ORMs, socket states, and microservice paradigms.",
    icon: <TrendingUp className="w-8 h-8 text-teal-500 mb-4" />,
  },
  {
    title: "Building Real Value",
    desc: "Code is just a tool. The real magic happens when software solves human problems, optimizes workflows, or builds functional connections for users.",
    icon: <Heart className="w-8 h-8 text-lime-500 mb-4" />,
  },
];

// Highlights Data
const quickHighlights = [
  "MERN Stack Specialist",
  "Full-Stack Live Systems",
  "Responsive Fluid Layouts",
  "Secure JWT Auth & Validation",
  "Low-Latency WebSockets",
  "Cloud & Container Deploy",
];

// Personal Interests
const beyondCoding = [
  { label: "Open Source", icon: <Globe className="w-4 h-4 text-emerald-500" /> },
  { label: "Reading Tech Blogs", icon: <BookOpen className="w-4 h-4 text-teal-500" /> },
  { label: "UI Inspiration", icon: <Paintbrush className="w-4 h-4 text-lime-500" /> },
  { label: "Exploring AI Nodes", icon: <Cpu className="w-4 h-4 text-emerald-500" /> },
  { label: "Coffee & Late Nights", icon: <Coffee className="w-4 h-4 text-teal-500" /> },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pb-24 relative overflow-hidden">
      
      {/* Background Aurora glowing blobs - static low opacity */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] bg-[#22C55E]/[0.03] dark:bg-[#22C55E]/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[500px] h-[500px] bg-[#2DD4BF]/[0.03] dark:bg-[#2DD4BF]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[50%] left-[25%] w-[400px] h-[400px] bg-[#A3E635]/[0.015] dark:bg-[#A3E635]/3 blur-[120px] rounded-full pointer-events-none" />

      {/* 1. HERO ABOUT SECTION */}
      <section className="pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 w-fit">
              <span className="text-[10px] font-bold font-mono text-gradient-green uppercase tracking-widest">// ABOUT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-heading leading-tight">
              Creating Digital Experiences <br />
              <span className="text-gradient-green">with Purpose</span>
            </h1>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl">
              I am Harmin Kalathiya, a Full Stack Developer specializing in the MERN stack and Next.js. Currently pursuing my MCA at Kadi Sarva Vishwavidyalaya and holding a BCA with a 9.34 CGPA from Charotar University, I build high-performance web systems. With hands-on intern and freelance experience at CypherChain Infotech, I focus on clean architecture, scalable backends, and responsive frontend applications.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Link href="/projects">
                <Button className="w-full sm:w-auto bg-gradient-green text-white font-bold hover:opacity-90 shadow-green-glow transition-all duration-300 cursor-pointer rounded-xl py-6 px-8 text-sm">
                  View Projects
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="/resume.pdf" download="Harmin_Kalathiya_Resume.pdf">
                <Button variant="outline" className="w-full sm:w-auto border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-6 px-8 text-sm">
                  Download Resume
                  <Download className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>

          {/* Right Block - Floating Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <FadeInWhenVisible className="relative">
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 border border-dashed border-border/60 rounded-2xl animate-[spin_50s_linear_infinite] pointer-events-none" />
              
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-[280px] h-[360px] sm:w-[310px] sm:h-[390px] rounded-2xl bg-gradient-green p-[1.5px] shadow-green-glow overflow-hidden"
              >
                <div className="w-full h-full bg-card rounded-[15px] overflow-hidden relative group">
                  <img
                    src="/profile.jpeg"
                    alt="Harmin Kalathiya"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Text Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07110D]/90 via-[#07110D]/30 to-transparent flex flex-col justify-end p-6 text-left">
                    <h3 className="text-xl font-bold text-white font-heading">Harmin Kalathiya</h3>
                    <p className="text-xs text-primary font-mono uppercase tracking-widest mt-0.5">// Full Stack Developer</p>
                    <div className="flex flex-col gap-1.5 text-xs text-zinc-300 mt-2 font-mono">
                      <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-primary" /> Gujarat, India</span>
                      <span className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5 text-primary flex-shrink-0" /> MCA (Pursuing) / BCA</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeInWhenVisible>
          </div>

        </div>
      </section>

      {/* 2. "CURRENTLY" STATUS CARD */}
      <section className="py-6 relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <FadeInWhenVisible>
            <div className="p-4 rounded-2xl bg-card border border-border border-green-glow shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground font-mono">
                <span className="text-gradient-green font-bold">// STATUS:</span>
                <span>Pursuing MCA at KSV · open to freelance/full-time opportunities · building scalable waiting rooms</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Active For Hire</span>
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* 3. MY JOURNEY TIMELINE */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          
          <div className="text-center flex flex-col items-center gap-4 mb-20">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 02 JOURNEY</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
                My Professional Timeline
              </h2>
            </FadeInWhenVisible>
          </div>

          {/* Timeline Stack */}
          <div className="relative ml-4 md:ml-6 flex flex-col gap-12">
            {/* Gradient vertical line */}
            <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-600 via-teal-500 to-lime-400" />

            {journeyMilestones.map((milestone, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.08} className="relative pl-8 md:pl-10">
                
                {/* Node marker */}
                <span className="absolute left-[10px] top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border border-primary shadow-[0_0_12px_#22C55E] flex items-center justify-center z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                </span>

                {/* Card block */}
                <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-secondary rounded-lg">
                        {milestone.icon}
                      </div>
                      <h3 className="text-lg font-bold text-foreground font-heading">{milestone.title}</h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-gradient-green">{milestone.year}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>

              </FadeInWhenVisible>
            ))}
          </div>

        </div>
      </section>

      {/* 4. DEVELOPMENT PHILOSOPHY */}
      <section className="py-24 bg-background/50 border-t border-border relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="text-center flex flex-col items-center gap-4 mb-20">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 03 PHILOSOPHY</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
                Development Philosophy
              </h2>
            </FadeInWhenVisible>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophies.map((phi, idx) => (
              <StaggerItem key={idx}>
                <TiltCard className="h-full">
                  <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm flex flex-col gap-4 h-full">
                    <div className="p-3 bg-secondary rounded-xl w-fit">
                      {phi.icon}
                    </div>
                    <h3 className="text-md font-bold text-foreground font-heading">{phi.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {phi.desc}
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>

      {/* 5. TECHNOLOGIES I LOVE */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="text-center flex flex-col items-center gap-4 mb-20">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 04 TECH</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
                Core Stack I Trust
              </h2>
            </FadeInWhenVisible>
          </div>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {techStack.map((tech, idx) => (
              <StaggerItem key={idx}>
                <TiltCard>
                  <div className="p-5 rounded-2xl bg-card border border-border border-green-glow shadow-sm flex items-start gap-4 transition-all duration-300">
                    <div className="p-2 bg-secondary rounded-lg">
                      {tech.icon}
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-bold text-foreground">{tech.name}</h4>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{tech.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>

      {/* 6. MY WORKFLOW */}
      <section className="py-24 bg-background/50 border-t border-border relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          
          <div className="text-center flex flex-col items-center gap-4 mb-20">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 05 WORKFLOW</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
                My Structured Process
              </h2>
            </FadeInWhenVisible>
          </div>

          {/* Steps Layout */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-6 gap-6 relative">
            {workflowSteps.map((step, idx) => (
              <StaggerItem key={idx}>
                <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm flex flex-col gap-4 text-center md:text-left relative h-full">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-gradient-green">{step.step}</span>
                    <div className="p-2 bg-secondary rounded-lg">
                      {step.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground mb-1">{step.title}</h4>
                    <p className="text-[11px] text-muted-foreground leading-normal">{step.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>

      {/* 7. WHAT DRIVES ME */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="text-center flex flex-col items-center gap-4 mb-20">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 06 MOTIVATION</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
                What Drives Me
              </h2>
            </FadeInWhenVisible>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreDrivers.map((driver, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                <div className="p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm h-full flex flex-col text-left justify-between relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.01] to-transparent pointer-events-none" />
                  <div>
                    {driver.icon}
                    <h3 className="text-lg font-bold text-foreground font-heading mb-3">{driver.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {driver.desc}
                    </p>
                  </div>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>

        </div>
      </section>

      {/* 8. BEYOND CODING */}
      <section className="py-20 bg-background/50 border-t border-border relative z-10">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeInWhenVisible className="flex flex-col items-center gap-6">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 07 BEYOND CODING</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-heading">Human Interests</h2>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
              {beyondCoding.map((chip, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-4 py-2 bg-card border border-border border-green-glow rounded-full text-xs text-muted-foreground hover:text-foreground transition-colors cursor-default shadow-sm"
                >
                  {chip.icon}
                  <span>{chip.label}</span>
                </div>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
      <section className="py-24 border-t border-border relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.01] via-transparent to-teal-500/[0.01] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-4xl text-center flex flex-col items-center gap-8">
          
          <FadeInWhenVisible className="flex flex-col items-center gap-4">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// COLLABORATE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground font-heading leading-tight">
              Let's Build Something <br />
              <span className="text-gradient-green">Amazing Together</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed mt-2">
              Whether you need to scale database structures, build real-time communication modules, or optimize responsive clients, let's schedule an intro session.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.1} className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <Link href="/contact">
              <Button className="w-full sm:w-auto bg-gradient-green text-white font-bold hover:opacity-90 shadow-green-glow transition-all duration-300 cursor-pointer rounded-xl py-6 px-8 text-sm">
                Contact Me
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" className="w-full sm:w-auto border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-6 px-8 text-sm">
                View My Work
              </Button>
            </Link>
          </FadeInWhenVisible>

        </div>
      </section>

    </div>
  );
}
