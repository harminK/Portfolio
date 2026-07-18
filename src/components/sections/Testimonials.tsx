"use client";

import React from "react";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";

export function Testimonials() {
  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/[0.02] dark:bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <FadeInWhenVisible className="flex flex-col items-center gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 05 RECOMMENDATIONS</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              Client Testimonials
            </h2>
          </FadeInWhenVisible>
        </div>

        {/* Testimonials Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <StaggerItem key={test.id} className="h-full">
              <div className="h-full flex flex-col justify-between p-8 rounded-2xl bg-card border border-border border-green-glow shadow-sm relative group">
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-primary/5 absolute top-6 right-8 group-hover:text-primary/10 transition-colors" />

                <div className="relative z-10 flex flex-col gap-6">
                  <p className="text-muted-foreground text-sm leading-relaxed italic">
                    &ldquo;{test.content}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  {/* Avatar circle */}
                  <div className="w-10 h-10 rounded-full bg-gradient-green p-[1px] flex items-center justify-center font-bold text-xs text-white shadow-green-glow">
                    {test.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold text-sm">{test.name}</h4>
                    <p className="text-zinc-500 text-xs">{test.role}, {test.company}</p>
                  </div>
                </div>

              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
