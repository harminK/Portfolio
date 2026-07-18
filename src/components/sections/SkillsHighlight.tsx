"use client";

import React from "react";
import Link from "next/link";
import { Code2, Server, Database, Wrench, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { TiltCard } from "@/components/motion/TiltCard";

const categories = [
  {
    title: "Frontend Engineering",
    icon: <Code2 className="w-8 h-8 text-emerald-500" />,
    skills: ["React.js & Next.js", "Redux Toolkit", "Tailwind CSS", "HTML5 & CSS3", "Framer Motion"],
    borderColor: "hover:border-emerald-500/30",
  },
  {
    title: "Backend Development",
    icon: <Server className="w-8 h-8 text-teal-500" />,
    skills: ["Node.js", "Express.js", "REST API Design", "WebSocket (Socket.io)", "JWT Security"],
    borderColor: "hover:border-teal-500/30",
  },
  {
    title: "Database Management",
    icon: <Database className="w-8 h-8 text-lime-500" />,
    skills: ["MongoDB & Mongoose", "PostgreSQL", "MySQL", "Prisma ORM", "Redis & Upstash"],
    borderColor: "hover:border-lime-500/30",
  },
  {
    title: "DevOps & Tools",
    icon: <Wrench className="w-8 h-8 text-emerald-500" />,
    skills: ["Git & GitHub", "Postman APIs", "Agile delivery", "ESLint & Prettier"],
    borderColor: "hover:border-emerald-500/30",
  },
];

export function SkillsHighlight() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-10 right-0 w-[500px] h-[300px] bg-emerald-500/[0.02] dark:bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <FadeInWhenVisible className="flex flex-col gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 02 TECHNICAL SPECIFICATION</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              Technical Competency Stack
            </h2>
          </FadeInWhenVisible>
          <FadeInWhenVisible delay={0.15}>
            <Link href="/tech-stack">
              <Button className="border border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-5 px-6">
                View Full Competency Map
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeInWhenVisible>
        </div>

        {/* Categories Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <StaggerItem key={index} className="h-full">
              <TiltCard className="h-full">
                <div className={`group h-full p-8 rounded-2xl bg-card border border-border border-green-glow transition-all duration-300 shadow-sm`}>
                  
                  <div className="mb-6">{cat.icon}</div>
                  
                  <h3 className="text-lg font-bold text-foreground font-heading mb-4 group-hover:text-primary transition-colors">
                    {cat.title}
                  </h3>

                  <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                    {cat.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
