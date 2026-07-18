"use client";

import React from "react";
import { LayoutGrid, Zap, Heart, Boxes, ShieldCheck, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";

const principles = [
  {
    title: "Clean Architecture",
    description: "Build applications with a scalable and maintainable structure that separates concerns cleanly.",
    icon: <LayoutGrid className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Performance Focus",
    description: "Optimize loading speed, responsiveness, and overall efficiency to deliver instant load states.",
    icon: <Zap className="w-6 h-6 text-teal-500" />,
  },
  {
    title: "User Experience",
    description: "Create intuitive, accessible, and enjoyable interfaces that prioritize usability first.",
    icon: <Heart className="w-6 h-6 text-lime-500" />,
  },
  {
    title: "Reusable Components",
    description: "Write modular, extensible code structures that can be easily maintained and expanded.",
    icon: <Boxes className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: "Secure Development",
    description: "Implement authentication, schema validation, and database security best practices.",
    icon: <ShieldCheck className="w-6 h-6 text-teal-500" />,
  },
  {
    title: "Continuous Improvement",
    description: "Keep learning modern technologies and improving development workflows for faster delivery.",
    icon: <TrendingUp className="w-6 h-6 text-lime-500" />,
  },
];

export function DevelopmentPrinciples() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background emerald, teal, and lime gradient blobs */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] bg-[#22C55E]/[0.02] dark:bg-[#22C55E]/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#2DD4BF]/[0.02] dark:bg-[#2DD4BF]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[45%] w-[350px] h-[350px] bg-[#A3E635]/[0.015] dark:bg-[#A3E635]/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-start gap-4 mb-16 max-w-2xl text-left">
          <FadeInWhenVisible className="flex flex-col gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// DEVELOPMENT</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              My Core Principles
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Every project is built with quality, scalability, performance, and user experience in mind. I believe in writing software that is not just functional, but built to last.
            </p>
          </FadeInWhenVisible>
        </div>

        {/* Content Layout - Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((principle, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover="hover"
                initial="initial"
                className="group relative p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm overflow-hidden flex flex-col gap-5 cursor-pointer"
              >
                {/* Visual Glow overlay gradient in background */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.01] via-transparent to-lime-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Scale and translate on hover */}
                <motion.div
                  className="flex flex-col gap-4 w-full"
                  variants={{
                    hover: { scale: 1.03, y: -4 },
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                >
                  <div className="flex items-center justify-between">
                    {/* Icon with spring rotate on hover */}
                    <div className="p-3 bg-secondary rounded-xl flex items-center justify-center">
                      <motion.div
                        variants={{
                          hover: { rotate: 8, scale: 1.1 },
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      >
                        {principle.icon}
                      </motion.div>
                    </div>
                  </div>

                  {/* Copy Block */}
                  <div className="text-left flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-foreground font-heading group-hover:text-primary transition-colors duration-300">
                      {principle.title}
                    </h3>
                    
                    {/* Small horizontal gradient accent line */}
                    <div className="w-12 h-[2px] bg-gradient-green rounded-full group-hover:w-20 transition-all duration-300" />
                    
                    <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>

              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
