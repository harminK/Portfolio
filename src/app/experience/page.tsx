"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
  Clock,
  ChevronDown,
  BookOpen,
  Download,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerContainer";
import { TiltCard } from "@/components/motion/TiltCard";

// Custom detailed experience data
const detailedRoles = [
  {
    id: "current",
    tabLabel: "Present",
    role: "MCA Student & Freelance Full Stack Developer",
    company: "Open to Full-Time Opportunities",
    period: "2026 - Present",
    type: "Currently Pursuing MCA",
    summary:
      "Currently pursuing a Master of Computer Applications (MCA) while working as a freelance Full Stack Developer. Actively seeking full-time opportunities where I can contribute to building scalable web applications using modern JavaScript technologies.",
    whatIDid: [
      "Developing custom web applications for freelance clients using Next.js, React.js, Node.js, and MongoDB.",
      "Building responsive, production-ready applications with TypeScript and Tailwind CSS.",
      "Designing secure REST APIs, implementing authentication, and optimizing database performance.",
      "Continuously enhancing technical skills through real-world projects, open-source contributions, and MCA coursework.",
    ],
    techStack:
      "Next.js, React.js, Node.js, Express.js, MongoDB, PostgreSQL, TypeScript, Tailwind CSS, REST APIs, Prisma, Git",
    keyOutcome:
      "Successfully balancing postgraduate studies with freelance development while actively pursuing a Full Stack Developer role.",

    projects: [{ name: "RushGuard", href: "/projects" }],
  },
  {
    id: "freelance",
    tabLabel: "Freelance",
    role: "Freelance Full Stack Developer",
    company: "Local Client Projects",
    period: "2023 - 2024",
    type: "Freelance",
    summary:
      "Worked with local businesses and individual clients to design, develop, and deploy custom web applications. Delivered responsive, user-friendly solutions while managing projects from planning to production.",
    whatIDid: [
      "Developed custom business websites, admin dashboards, and web applications for local clients.",
      "Built responsive user interfaces using React.js and Tailwind CSS with a focus on performance and usability.",
      "Designed and integrated REST APIs, authentication, and database operations for client requirements.",
      "Handled client communication, requirement gathering, deployment, domain configuration, and post-launch support.",
    ],
    techStack:
      "React.js, Next.js, Node.js, Express.js, MongoDB, JavaScript, TypeScript, Tailwind CSS, REST APIs, Git, Postman",
    keyOutcome:
      "Successfully delivered multiple freelance projects for local clients, building long-term relationships through reliable and high-quality development services.",

    projects: [{ name: "PROGST", href: "/projects" }],
  },
  {
    id: "internship",
    tabLabel: "Internship",
    role: "Full Stack Intern",
    company: "CypherChain Infotech",
    period: "Jan 2025 - June 2025",
    type: "Internship",
    summary:
      "Supported senior developers in constructing high-performance server structures, modeling database schemas, and running system test routines.",
    whatIDid: [
      "Assisted in optimizing slow MongoDB queries and indexing structures.",
      "Wrote script runs and API payloads inside verification pipelines.",
      "Contributed to clean code reviews, documenting routes, and deployment tests.",
      "Resolved 15+ system bugs and layout adjustments during sprint runs.",
    ],
    techStack:
      "React.js, Node.js, Express.js, MongoDB, TypeScript, Git, Postman API tools",
    keyOutcome:
      "Contributed to codebase optimization, reducing API load cycles for core client dashboard nodes.",
    projects: [{ name: "PROGST", href: "/projects" }],
  },
];

// Team Values
const teamValues = [
  {
    title: "Ownership",
    desc: "Taking complete charge of projects from database structures to responsive stylesheets.",
    icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Clear Communication",
    desc: "Collaborating smoothly with developers, product managers, and clients.",
    icon: <Users className="w-6 h-6 text-teal-500" />,
  },
  {
    title: "Fast Iteration",
    desc: "Shipping robust, clean-code features in rapid, incremental design cycles.",
    icon: <Zap className="w-6 h-6 text-lime-500" />,
  },
  {
    title: "Reliability Under Deadlines",
    desc: "Estimating milestones accurately and deploying builds consistently on time.",
    icon: <Clock className="w-6 h-6 text-emerald-500" />,
  },
];

// Compact Skills Snapshot Categories
const skillsSnapshot = [
  {
    name: "Frontend",
    tags: ["React", "Next.js", "Redux", "Tailwind", "HTML5"],
  },
  {
    name: "Backend",
    tags: ["Node.js", "Express.js", "Prisma", "REST APIs", "WebSockets"],
  },
  { name: "Databases", tags: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
  { name: "Tools", tags: ["Git & GitHub", "Postman", "TypeScript", "Agile"] },
];

export default function ExperiencePage() {
  const [activeTab, setActiveTab] = useState("agency");
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    "what-i-did",
  );

  const currentRole =
    detailedRoles.find((r) => r.id === activeTab) || detailedRoles[0];

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      {/* Background glowing blobs */}
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-[#22C55E]/[0.02] dark:bg-[#22C55E]/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] bg-[#2DD4BF]/[0.02] dark:bg-[#2DD4BF]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* Hero Section */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <FadeInWhenVisible className="flex flex-col items-center gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">
              // EXPERIENCE
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-heading">
              How I've Grown as a Developer
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
              Full-stack development across internships, freelance work, and
              agency environments (CypherChain Infotech), constructing
              responsive and scalable MERN / Next.js software.
            </p>
          </FadeInWhenVisible>
        </div>

        {/* 2. ROLE SWITCHER COMPONENT */}
        <div className="mb-24">
          <FadeInWhenVisible delay={0.1}>
            {/* Tabs Selector Bar */}
            <div className="flex justify-center mb-8">
              <div className="flex bg-card border border-border border-green-glow p-1.5 rounded-2xl shadow-sm relative w-fit">
                {detailedRoles.map((role) => {
                  const isActive = activeTab === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => {
                        setActiveTab(role.id);
                        setOpenAccordion("what-i-did"); // reset accordion
                      }}
                      className={`relative px-6 py-2.5 rounded-xl text-xs font-bold font-mono uppercase tracking-widest transition-all cursor-pointer z-10 ${
                        isActive
                          ? "text-white"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeExperienceTabIndicator"
                          className="absolute inset-0 bg-gradient-green rounded-xl shadow-green-glow -z-10"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 25,
                          }}
                        />
                      )}
                      {role.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Display Role Panel details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-3xl bg-card border border-border border-green-glow shadow-sm flex flex-col gap-6 text-left relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.005] to-transparent pointer-events-none" />

                {/* Meta block */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-secondary rounded-xl">
                      <Briefcase className="w-5 h-5 text-primary animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground font-heading">
                        {currentRole.role}
                      </h3>
                      <p className="text-sm text-zinc-500 font-semibold">
                        {currentRole.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 font-mono">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gradient-green bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                      {currentRole.type}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {currentRole.period}
                    </span>
                  </div>
                </div>

                {/* Narrative Summary */}
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed italic border-l-2 border-primary pl-4 py-1">
                  &ldquo;{currentRole.summary}&rdquo;
                </p>

                {/* Custom Animated Accordion */}
                <div className="flex flex-col border border-border rounded-2xl overflow-hidden mt-2">
                  {/* Accordion Block 1: What I did */}
                  <div className="border-b border-border">
                    <button
                      onClick={() =>
                        setOpenAccordion(
                          openAccordion === "what-i-did" ? null : "what-i-did",
                        )
                      }
                      className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-foreground hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-gradient-green uppercase tracking-wider">
                        // What I did
                      </span>
                      {openAccordion === "what-i-did" ? (
                        <ChevronUp className="w-4 h-4 text-primary" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    {openAccordion === "what-i-did" && (
                      <div className="p-4 bg-background/40 flex flex-col gap-2.5 text-xs text-muted-foreground">
                        {currentRole.whatIDid.map((bullet, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Accordion Block 2: Tech stack used */}
                  <div className="border-b border-border">
                    <button
                      onClick={() =>
                        setOpenAccordion(
                          openAccordion === "tech-used" ? null : "tech-used",
                        )
                      }
                      className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-foreground hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-gradient-green uppercase tracking-wider">
                        // Tech stack used
                      </span>
                      {openAccordion === "tech-used" ? (
                        <ChevronUp className="w-4 h-4 text-primary" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    {openAccordion === "tech-used" && (
                      <div className="p-4 bg-background/40 text-xs text-muted-foreground leading-relaxed">
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-md inline-block">
                          {currentRole.techStack}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Accordion Block 3: Key outcome */}
                  <div>
                    <button
                      onClick={() =>
                        setOpenAccordion(
                          openAccordion === "key-outcome"
                            ? null
                            : "key-outcome",
                        )
                      }
                      className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-foreground hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-gradient-green uppercase tracking-wider">
                        // Key outcome
                      </span>
                      {openAccordion === "key-outcome" ? (
                        <ChevronUp className="w-4 h-4 text-primary" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    {openAccordion === "key-outcome" && (
                      <div className="p-4 bg-background/40 text-xs text-muted-foreground leading-relaxed font-semibold">
                        {currentRole.keyOutcome}
                      </div>
                    )}
                  </div>
                </div>

                {/* Project links chips */}
                <div className="flex items-center gap-3 mt-2 border-t border-border pt-4">
                  <span className="text-[10px] font-bold font-mono text-muted-foreground uppercase tracking-widest">
                    // Projects Built:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentRole.projects.map((proj) => (
                      <Link key={proj.name} href={proj.href}>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full hover:bg-emerald-500/20 transition-all">
                          <BookOpen className="w-3 h-3" />
                          {proj.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </FadeInWhenVisible>
        </div>

        {/* 3. SKILLS SNAPSHOT */}
        <div className="mb-24 py-12 border-y border-border relative">
          <FadeInWhenVisible>
            <div className="text-center flex flex-col items-center gap-3 mb-10">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">
                // SKILLS SNAPSHOT
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-foreground font-heading">
                Technology Overview
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {skillsSnapshot.map((cat) => (
                <div key={cat.name} className="flex flex-col gap-3 text-left">
                  <h4 className="text-xs font-bold font-mono text-gradient-green uppercase tracking-wider">
                    {cat.name}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>

        {/* 4. WHAT I BRING TO A TEAM */}
        <div className="mb-24">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">
                // CONTRIBUTIONS
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground font-heading">
                What I Bring to a Team
              </h2>
            </FadeInWhenVisible>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamValues.map((val, idx) => (
              <StaggerItem key={idx}>
                <TiltCard className="h-full">
                  <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm h-full flex flex-col gap-4 text-left transition-colors duration-300">
                    <div className="p-3 bg-secondary rounded-xl w-fit">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground mb-1">
                        {val.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* 5. CALL TO ACTION */}
        <section className="py-20 rounded-3xl bg-card border border-border border-green-glow relative overflow-hidden text-center z-10 flex flex-col items-center gap-6 max-w-4xl mx-auto shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.01] via-transparent to-teal-500/[0.01] pointer-events-none" />

          <FadeInWhenVisible className="flex flex-col items-center gap-3 max-w-2xl px-6">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">
              // COLLABORATE
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground font-heading leading-tight">
              Interested in Working Together?
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mt-2">
              Whether you need to secure API layouts, consult on schema models,
              or contract MERN stack features, let's schedule an introductory
              talk.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible
            delay={0.1}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto px-6"
          >
            <Link href="/contact">
              <Button className="w-full sm:w-auto bg-gradient-green text-white font-bold hover:opacity-90 shadow-green-glow transition-all duration-300 cursor-pointer rounded-xl py-6 px-8 text-sm">
                Contact Me
              </Button>
            </Link>
            <a href="/resume.pdf" download="Harmin_Kalathiya_Resume.pdf">
              <Button
                variant="outline"
                className="w-full sm:w-auto border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-6 px-8 text-sm"
              >
                Download Resume
              </Button>
            </a>
          </FadeInWhenVisible>
        </section>
      </div>
    </div>
  );
}
