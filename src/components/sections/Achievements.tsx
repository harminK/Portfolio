"use client";

import React from "react";
import { Code, CheckCircle, Lightbulb } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { CountUp } from "@/components/motion/CountUp";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";

const stats = [
  {
    label: "Web apps built",
    value: 10,
    suffix: "+",
    icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
  },
  {
    label: "Tech Mastered",
    value: 15,
    suffix: "+",
    icon: <Lightbulb className="w-6 h-6 text-teal-500" />,
  },
  {
    label: "GitHub Repos",
    value: 10,
    suffix: "+",
    icon: <FaGithub className="w-6 h-6 text-lime-500" />,
  },
  {
    label: "Agile Sprints",
    value: 50,
    suffix: "+",
    icon: <Code className="w-6 h-6 text-emerald-500" />,
  },
];

export function Achievements() {
  return (
    <section className="py-20 bg-background border-t border-border relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <StaggerItem key={idx}>
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm">

                <div className="p-3 bg-secondary rounded-xl mb-4">
                  {stat.icon}
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-foreground font-heading mb-1.5">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </div>

                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider font-mono">
                  {stat.label}
                </span>

              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
