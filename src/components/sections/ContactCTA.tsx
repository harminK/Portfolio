"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";

export function ContactCTA() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background glowing blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-emerald-500/[0.02] dark:bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl">
        <FadeInWhenVisible>
          <div className="relative rounded-3xl bg-card border border-border border-green-glow p-10 md:p-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 shadow-sm">
            {/* Overlay glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.02] via-transparent to-teal-500/[0.02] pointer-events-none" />

            <div className="flex flex-col gap-4 relative z-10 max-w-xl text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 w-fit">
                <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                <span className="text-[10px] font-bold font-mono text-gradient-green uppercase tracking-widest">// Let's collaborate</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-heading leading-tight">
                Ready to build something together?
              </h2>
              
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                Whether you need a full-stack dashboard, real-time message architectures, or complex rate-limiting systems, let's discuss details.
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0">
              <Link href="/contact">
                <Button className="bg-gradient-green text-white font-bold px-8 py-6 rounded-xl flex items-center gap-2 cursor-pointer shadow-green-glow hover:opacity-90">
                  Get In Touch
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
