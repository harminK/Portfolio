"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Code, Database, Globe } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaReact, FaNodeJs } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useTypewriter } from "@/hooks/useTypewriter";
import { motion } from "framer-motion";

export function Hero() {
  const roles = ["Full Stack Developer", "MERN Developer", "React Developer", "Continuous Learner"];
  const typedText = useTypewriter(roles, 100, 50, 2000);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 bg-background">
      {/* Background Aurora glowing blobs using specified colors #22C55E and #2DD4BF */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] bg-[#22C55E]/[0.04] dark:bg-[#22C55E]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-[#2DD4BF]/[0.04] dark:bg-[#2DD4BF]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 w-fit">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="text-[10px] font-bold uppercase tracking-widest font-mono text-gradient-green">// Available for Hire</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground font-heading leading-tight">
            Hi, I am <br />
            <span className="text-gradient-green font-extrabold">
              Harmin Kalathiya
            </span>
          </h1>

          <h2 className="text-xl sm:text-3xl font-medium text-muted-foreground h-[40px] flex items-center">
            <span>I am a </span>
            <span className="text-gradient-green ml-2 border-r-2 border-primary animate-caret pr-1 font-mono font-bold">
              {typedText}
            </span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            I build responsive, clean-code full stack web applications using Next.js, TypeScript, React, Node, Express, PostgreSQL, and MongoDB.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link href="/contact">
              <Button className="w-full sm:w-auto bg-gradient-green text-white font-bold hover:opacity-90 shadow-green-glow transition-all duration-300 cursor-pointer rounded-xl py-6 px-8 text-sm">
                Contact Me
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

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6">
            <span className="text-xs font-bold uppercase tracking-wider font-mono text-gradient-green">// CONNECT:</span>
            <div className="flex gap-3">
              <a href="https://github.com/harminkalathiya" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-secondary hover:bg-primary/10 border border-border rounded-xl text-muted-foreground hover:text-primary transition-all">
                <FaGithub className="w-4.5 h-4.5" />
              </a>
              <a href="https://linkedin.com/in/harminkalathiya" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-secondary hover:bg-primary/10 border border-border rounded-xl text-muted-foreground hover:text-primary transition-all">
                <FaLinkedin className="w-4.5 h-4.5" />
              </a>
              <a href="https://instagram.com/harminkalathiya" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-secondary hover:bg-primary/10 border border-border rounded-xl text-muted-foreground hover:text-primary transition-all">
                <FaInstagram className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Graphic Placeholder */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] relative flex items-center justify-center">
            {/* Dashed background circle */}
            <div className="absolute inset-0 border border-dashed border-border rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-8 border border-border/40 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            
            {/* Elegant Core sphere with gradients - floating */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-[180px] h-[180px] sm:w-[230px] sm:h-[230px] rounded-full bg-gradient-to-tr from-emerald-500/10 via-teal-500/5 to-lime-400/10 border border-border backdrop-blur-2xl shadow-xl flex flex-col items-center justify-center relative overflow-hidden group"
            >
              <div className="relative z-10 flex flex-col items-center gap-2">
                <Code className="w-10 h-10 text-primary animate-pulse" />
                <span className="text-base font-extrabold text-foreground font-heading tracking-widest uppercase text-gradient-green text-center">
                  MERN & NEXT.JS
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-muted-foreground text-center">
                  React · Node · TS
                </span>
              </div>
            </motion.div>

            {/* Orbiting Tech Badges - animated */}
            <motion.div
              animate={{ y: [0, -12, 0], x: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 p-3 bg-card border border-border rounded-2xl shadow-md cursor-pointer hover:border-primary/45 transition-colors group"
            >
              <FaReact className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0], x: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-12 left-6 p-3 bg-card border border-border rounded-2xl shadow-md cursor-pointer hover:border-primary/45 transition-colors group"
            >
              <FaNodeJs className="w-5 h-5 text-lime-500 group-hover:scale-110 transition-transform" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0], x: [0, -5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-[60%] right-2 p-3 bg-card border border-border rounded-2xl shadow-md cursor-pointer hover:border-primary/45 transition-colors group"
            >
              <Database className="w-5 h-5 text-teal-500 group-hover:scale-110 transition-transform" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0], x: [0, 5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute top-[18%] left-[8%] p-3 bg-card border border-border rounded-2xl shadow-md cursor-pointer hover:border-primary/45 transition-colors group"
            >
              <Globe className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
