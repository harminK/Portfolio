"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { experiences } from "@/data/experience";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";

export function Experience() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background aurora blur */}
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-emerald-500/[0.02] dark:bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <FadeInWhenVisible className="flex flex-col gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 03 CAREER MILESTONES</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              Work Experience Timeline
            </h2>
          </FadeInWhenVisible>
          <FadeInWhenVisible delay={0.15}>
            <Link href="/experience">
              <Button className="border border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-5 px-6">
                View Full Timeline
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeInWhenVisible>
        </div>

        {/* Timeline Layout */}
        <div className="relative ml-4 md:ml-6 flex flex-col gap-12">
          {/* Vertical Gradient Line (emerald -> lime) */}
          <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-600 via-teal-500 to-lime-400" />

          {experiences.map((exp, idx) => (
            <FadeInWhenVisible key={exp.id} delay={idx * 0.1} className="relative pl-8 md:pl-10">
              
              {/* Glowing timeline marker node */}
              <span className="absolute left-[10px] top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border border-primary shadow-[0_0_12px_#22C55E] flex items-center justify-center z-10">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              </span>

              {/* Glassmorphic card contents */}
              <div className="p-6 md:p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm transition-all duration-300">
                
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                  <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{exp.role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Company details */}
                <h3 className="text-xl font-bold text-foreground mb-4 font-heading">
                  {exp.company}{" "}
                  <span className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded ml-2">
                    {exp.type}
                  </span>
                </h3>

                {/* Responsibilities list */}
                <ul className="flex flex-col gap-2.5 mb-6 text-sm text-muted-foreground">
                  {exp.description.slice(0, 3).map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed list-disc list-inside pl-1">
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tech tags - formatted as green-tinted glass pills */}
                <div className="flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </FadeInWhenVisible>
          ))}
        </div>

      </div>
    </section>
  );
}
