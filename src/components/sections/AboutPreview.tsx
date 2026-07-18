"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, User, Terminal, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";

export function AboutPreview() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-teal-500/[0.02] dark:bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Graphic/Grid */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <FadeInWhenVisible delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                
                <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm">
                  <Terminal className="w-8 h-8 text-emerald-500 mb-3" />
                  <h4 className="text-foreground font-bold mb-1">MERN Stack</h4>
                  <p className="text-xs text-muted-foreground leading-normal">Building custom databases and express gateways.</p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm mt-6">
                  <Cpu className="w-8 h-8 text-teal-500 mb-3" />
                  <h4 className="text-foreground font-bold mb-1">Next.js 14+</h4>
                  <p className="text-xs text-muted-foreground leading-normal">Optimizing React files to support SSG/SSR builds.</p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm">
                  <User className="w-8 h-8 text-lime-500 mb-3" />
                  <h4 className="text-foreground font-bold mb-1">Clean Code</h4>
                  <p className="text-xs text-muted-foreground leading-normal">Enforcing TypeScript compile checks and typings.</p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm mt-6">
                  <div className="w-8 h-8 rounded bg-gradient-green p-[1px] mb-3 flex items-center justify-center">
                    <div className="w-full h-full bg-card rounded-[3px] flex items-center justify-center">
                      <span className="text-xs font-bold text-foreground">HK</span>
                    </div>
                  </div>
                  <h4 className="text-foreground font-bold mb-1">MCA Pursuing</h4>
                  <p className="text-xs text-muted-foreground leading-normal">Integrating corporate computer theory and web engineering.</p>
                </div>

              </div>
            </FadeInWhenVisible>
          </div>

          {/* Right Column - Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <FadeInWhenVisible delay={0.2} className="flex flex-col gap-6">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 01 ABOUT ME</span>
              
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
                Results-Driven Full Stack Developer
              </h2>

              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                I specialize in building high-performance web applications using MERN and Next.js. With hands-on experience building waiting room systems, dashboards, and messaging channels, my focus is delivering clean code, fast databases, and responsive UIs.
              </p>

              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Currently pursuing an MCA at Kadi Sarva Vishwavidyalaya and holding a BCA with a 9.34 CGPA from Charotar University, I balance academic computer systems knowledge with real-world freelance delivery.
              </p>

              <div className="mt-4">
                <Link href="/about">
                  <Button className="border border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-5 px-6">
                    Read Journey Bio
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </FadeInWhenVisible>
          </div>

        </div>
      </div>
    </section>
  );
}
