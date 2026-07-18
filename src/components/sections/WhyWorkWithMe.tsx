"use client";

import React from "react";
import { Code2, Smartphone, Zap, Network, Activity, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";

const features = [
  {
    title: "Clean Code",
    description: "Writes readable, well-structured code that's easy to maintain and extend.",
    icon: <Code2 className="w-6 h-6 text-white" />,
    gradient: "from-emerald-600 to-teal-500",
  },
  {
    title: "Responsive Design",
    description: "Builds interfaces that look and work great on every screen size.",
    icon: <Smartphone className="w-6 h-6 text-white" />,
    gradient: "from-teal-500 to-lime-400",
  },
  {
    title: "Performance Optimization",
    description: "Focuses on fast load times and smooth, efficient applications.",
    icon: <Zap className="w-6 h-6 text-white" />,
    gradient: "from-lime-400 to-emerald-600",
  },
  {
    title: "Scalable Architecture",
    description: "Designs systems that grow cleanly as products and traffic scale.",
    icon: <Network className="w-6 h-6 text-white" />,
    gradient: "from-emerald-600 via-teal-500 to-lime-400",
  },
  {
    title: "Real-Time Applications",
    description: "Experienced building live, low-latency features like chat and queues.",
    icon: <Activity className="w-6 h-6 text-white" />,
    gradient: "from-teal-500 to-emerald-600",
  },
  {
    title: "Continuous Learning",
    description: "Stays current with modern tools and best practices to keep improving.",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    gradient: "from-lime-400 to-teal-500",
  },
];

export function WhyWorkWithMe() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background emerald, teal, and lime gradient blobs - low opacity and static */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] bg-[#22C55E]/[0.02] dark:bg-[#22C55E]/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#2DD4BF]/[0.02] dark:bg-[#2DD4BF]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[45%] w-[350px] h-[350px] bg-[#A3E635]/[0.015] dark:bg-[#A3E635]/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-4 mb-20">
          <FadeInWhenVisible className="flex flex-col items-center gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 05 WHY ME</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              More Than Just Code
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl leading-relaxed">
              I focus on building fast, scalable, user-friendly, and maintainable applications with attention to performance, modern tools, and clean engineering architecture.
            </p>
          </FadeInWhenVisible>
        </div>

        {/* Content Layout - Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover="hover"
                initial="initial"
                className="group relative p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm overflow-hidden flex items-start gap-6 cursor-pointer"
                custom={idx}
              >
                {/* Visual Glow overlay gradient in background */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.01] via-transparent to-lime-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Animated Parent scale and translate on hover */}
                <motion.div
                  className="flex items-start gap-6 w-full"
                  variants={{
                    hover: { scale: 1.03, y: -4 },
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                >
                  {/* Icon Gradient Container */}
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-[0_4px_20px_rgba(5,150,105,0.2)] flex-shrink-0 flex items-center justify-center`}>
                    <motion.div
                      variants={{
                        hover: { rotate: 8, scale: 1.1 },
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      {feature.icon}
                    </motion.div>
                  </div>

                  {/* Copy Block */}
                  <div className="text-left flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-foreground font-heading group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>

              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Section Footer */}
        <FadeInWhenVisible delay={0.3}>
          <div className="text-center border-t border-border/60 pt-8">
            <span className="text-xs sm:text-sm font-semibold font-mono text-gradient-green uppercase tracking-widest">
              "Building digital experiences that are fast, reliable, and built to last."
            </span>
          </div>
        </FadeInWhenVisible>

      </div>
    </section>
  );
}
