"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, ArrowRight, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerContainer";
import { TiltCard } from "@/components/motion/TiltCard";

function ProjectImage({
  src,
  alt,
  category,
}: {
  src: string;
  alt: string;
  category: string;
}) {
  const [error, setError] = React.useState(false);

  return (
    <div className="w-full h-44 rounded-xl bg-secondary border border-border mb-6 flex flex-col items-center justify-center relative overflow-hidden transition-colors">
      {!error && src ? (
        <img
          src={src.startsWith("/") ? src : `/${src}`}
          alt={alt}
          onError={() => setError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <>
          <Layers className="w-10 h-10 text-muted-foreground group-hover:text-primary group-hover:scale-105 transition-all duration-300" />
          <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase mt-2">
            {category}
          </span>
        </>
      )}
    </div>
  );
}

export function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <section className="py-24 bg-background border-t border-border relative overflow-hidden">
      {/* Background aurora */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-teal-500/[0.02] dark:bg-teal-500/5 blur-[125px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <FadeInWhenVisible className="flex flex-col gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">
              // 04 FEATURED WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              Selected Projects Showcase
            </h2>
          </FadeInWhenVisible>
          <FadeInWhenVisible delay={0.15}>
            <Link href="/projects">
              <Button className="border border-border text-foreground hover:bg-secondary hover:border-primary/45 transition-colors cursor-pointer rounded-xl py-5 px-6">
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeInWhenVisible>
        </div>

        {/* Projects Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <TiltCard className="h-full">
                <div className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm transition-all duration-300">
                  <div>
                    {/* Visual Card Top Frame */}
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      category={project.category}
                    />

                    <span className="text-[10px] font-mono tracking-widest text-primary uppercase">
                      // {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-foreground font-heading mt-1.5 mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags list - formatted as green-tinted glass pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full text-xs border-border hover:bg-secondary hover:border-primary/45 text-foreground cursor-pointer rounded-lg"
                        >
                          <FaGithub className="w-3.5 h-3.5 mr-1.5" />
                          Code
                        </Button>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button
                            size="sm"
                            className="w-full text-xs bg-gradient-green text-white hover:opacity-90 shadow-green-glow cursor-pointer rounded-lg"
                          >
                            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                            Live Demo
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
