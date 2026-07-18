"use client";

import React, { useState, useMemo } from "react";
import { Search, ExternalLink, Layers, Sparkles, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { TiltCard } from "@/components/motion/TiltCard";

const categories: ("All" | "Full Stack" | "Frontend" | "UI/UX" | "Packages")[] = [
  "All",
  "Full Stack",
  "Frontend",
  "UI/UX",
  "Packages",
];

function ProjectImage({ src, alt, category }: { src: string; alt: string; category: string }) {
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
          <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase mt-2">
            {category}
          </span>
        </>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Full Stack" | "Frontend" | "UI/UX" | "Packages">("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(searchTerm.toLowerCase())) ||
        project.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      {/* Background Aurora glowing blobs */}
      <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-[#22C55E]/[0.03] dark:bg-[#22C55E]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-[#2DD4BF]/[0.03] dark:bg-[#2DD4BF]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {/* Header Block */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <FadeInWhenVisible className="flex flex-col items-center gap-3">
            <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// 06 MY WORKS</span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-heading">
              Creative Portfolio Projects
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
              Explore my collection of web solutions, cataloged by technology category and structural specifications.
            </p>
          </FadeInWhenVisible>
        </div>

        {/* Filter controls */}
        <FadeInWhenVisible delay={0.15}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-card border border-border border-green-glow p-4 rounded-2xl shadow-sm">
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                      isSelected
                        ? "bg-gradient-green text-white shadow-green-glow"
                        : "bg-secondary border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/85"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-[300px]">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                type="text"
                placeholder="Search projects or stack..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background border-border text-foreground rounded-xl text-xs placeholder:text-muted-foreground focus-visible:ring-primary/50"
              />
            </div>

          </div>
        </FadeInWhenVisible>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <FadeInWhenVisible className="text-center py-20 border border-dashed border-border rounded-2xl bg-card/20">
            <span className="text-sm text-muted-foreground">// No projects matched your current search parameters.</span>
          </FadeInWhenVisible>
        ) : (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <StaggerItem key={project.id} className="h-full">
                <TiltCard className="h-full">
                  <div
                    onClick={() => setActiveProject(project)}
                    className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      {/* Grid Image / Graphic Placeholder */}
                      <ProjectImage src={project.image} alt={project.title} category={project.category} />

                      <span className="text-[10px] font-mono tracking-widest text-primary uppercase">// {project.category}</span>
                      <h3 className="text-xl font-bold text-foreground font-heading mt-1.5 mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Tech stack tags - green glass pills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="text-[10px] text-muted-foreground group-hover:text-primary flex items-center gap-1.5 group-hover:underline font-semibold font-mono">
                        // View Specifications &rarr;
                      </span>
                    </div>

                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

      </div>

      {/* Projects Details Dialog Modal */}
      <Dialog open={activeProject !== null} onOpenChange={() => setActiveProject(null)}>
        <DialogContent className="bg-card border-border text-foreground max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-xl">
          {activeProject && (
            <>
              <DialogHeader className="text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-primary/20 bg-primary/5 w-fit mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[9px] font-bold font-mono text-gradient-green uppercase tracking-widest">
                    // {activeProject.category} Project
                  </span>
                </div>
                <DialogTitle className="text-2xl font-bold text-foreground font-heading">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm mt-2 leading-relaxed">
                  {activeProject.longDescription}
                </DialogDescription>
              </DialogHeader>

              {/* Core Features */}
              <div className="my-6">
                <h4 className="text-xs font-bold font-mono text-gradient-green uppercase tracking-wider mb-3">// Key Specifications</h4>
                <ul className="flex flex-col gap-2.5 text-muted-foreground text-xs">
                  {activeProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <Code className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Extended Stack Badges */}
              <div className="mb-8">
                <h4 className="text-xs font-bold font-mono text-gradient-green uppercase tracking-wider mb-3">// Full Stack Dependencies</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 border-t border-border pt-6">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    variant="outline"
                    className="w-full border-border hover:bg-secondary hover:border-primary/45 text-foreground cursor-pointer rounded-xl py-5"
                  >
                    <FaGithub className="w-4 h-4 mr-2" />
                    Source Code
                  </Button>
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      className="w-full bg-gradient-green text-white font-semibold hover:opacity-90 shadow-green-glow cursor-pointer rounded-xl py-5"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Preview
                    </Button>
                  </a>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
}
