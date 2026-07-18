"use client";

import React, { useState, useMemo } from "react";
import { Code2, Server, Database, Wrench, Search, Info } from "lucide-react";
import { skills } from "@/data/skills";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInWhenVisible } from "@/components/motion/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";

// Import brand icons
import { FaReact, FaHtml5, FaNodeJs, FaGithub } from "react-icons/fa";
import {
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiExpress,
  SiPrisma,
  SiPostman,
  SiSocketdotio,
  SiRedis,
  SiMongodb,
  SiMysql,
} from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";

const categories = [
  { id: "Frontend", label: "Frontend", icon: <Code2 className="w-3.5 h-3.5 mr-1.5" /> },
  { id: "Backend", label: "Backend", icon: <Server className="w-3.5 h-3.5 mr-1.5" /> },
  { id: "Database", label: "Databases", icon: <Database className="w-3.5 h-3.5 mr-1.5" /> },
  { id: "Tools", label: "Tools", icon: <Wrench className="w-3.5 h-3.5 mr-1.5" /> },
];

// Helper to resolve skill icons dynamically
function getSkillIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("react.js")) return <FaReact className="w-6 h-6 text-emerald-500" />;
  if (n.includes("next.js")) return <SiNextdotjs className="w-6 h-6 text-teal-500" />;
  if (n.includes("redux")) return <SiRedux className="w-6 h-6 text-lime-500" />;
  if (n.includes("tailwind")) return <SiTailwindcss className="w-6 h-6 text-emerald-500" />;
  if (n.includes("html5")) return <FaHtml5 className="w-6 h-6 text-teal-500" />;
  if (n.includes("node.js")) return <FaNodeJs className="w-6 h-6 text-lime-500" />;
  if (n.includes("express.js")) return <SiExpress className="w-6 h-6 text-emerald-500" />;
  if (n.includes("prisma")) return <SiPrisma className="w-6 h-6 text-teal-500" />;
  if (n.includes("rest api") || n.includes("postman")) return <SiPostman className="w-6 h-6 text-lime-500" />;
  if (n.includes("websocket") || n.includes("socket.io")) return <SiSocketdotio className="w-6 h-6 text-emerald-500" />;
  if (n.includes("redis")) return <SiRedis className="w-6 h-6 text-teal-500" />;
  if (n.includes("mongodb")) return <SiMongodb className="w-6 h-6 text-lime-500" />;
  if (n.includes("postgresql")) return <BiLogoPostgresql className="w-6 h-6 text-emerald-500" />;
  if (n.includes("mysql")) return <SiMysql className="w-6 h-6 text-teal-500" />;
  if (n.includes("git")) return <FaGithub className="w-6 h-6 text-lime-500" />;
  return <Code2 className="w-6 h-6 text-emerald-500" />;
}

export default function TechStackPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Toggle category filters. "All" (empty selected array) is the default.
  const toggleCategory = (catId: string) => {
    if (catId === "All") {
      setSelectedCategories([]);
    } else {
      if (selectedCategories.includes(catId)) {
        const next = selectedCategories.filter((c) => c !== catId);
        setSelectedCategories(next);
      } else {
        setSelectedCategories([...selectedCategories, catId]);
      }
    }
  };

  // Filter logic
  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(skill.category);
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategories]);

  return (
    <TooltipProvider delay={100}>
      <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
        {/* Background glowing blob */}
        <div className="absolute top-[10%] left-[10%] w-[450px] h-[450px] bg-emerald-500/[0.02] dark:bg-emerald-500/5 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-teal-500/[0.02] dark:bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          
          {/* Header Block */}
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <FadeInWhenVisible className="flex flex-col items-center gap-3">
              <span className="text-xs font-bold font-mono text-gradient-green uppercase tracking-widest">// TECH STACK</span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-heading">
                Tools I Build With
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
                Discover the architectural components, libraries, and utilities that back my system designs.
              </p>
            </FadeInWhenVisible>
          </div>

          {/* Controls Row */}
          <FadeInWhenVisible delay={0.1}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-card border border-border border-green-glow p-4 rounded-2xl shadow-sm">
              {/* Category Filter Chips */}
              <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
                <button
                  onClick={() => toggleCategory("All")}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    selectedCategories.length === 0
                      ? "bg-gradient-green text-white shadow-green-glow border-transparent"
                      : "bg-secondary border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/85"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => {
                  const isActive = selectedCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center ${
                        isActive
                          ? "bg-gradient-green text-white shadow-green-glow border-transparent"
                          : "bg-secondary border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/85"
                      }`}
                    >
                      {cat.icon}
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-[280px]">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <Input
                  type="text"
                  placeholder="Search tools or stack..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-border text-foreground rounded-xl text-xs placeholder:text-muted-foreground focus-visible:ring-primary/50"
                />
              </div>
            </div>
          </FadeInWhenVisible>

          {/* Tech Grid Explorer */}
          <div className="relative">
            {filteredSkills.length === 0 ? (
              <FadeInWhenVisible>
                <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-card/20 flex flex-col items-center gap-3">
                  <Info className="w-8 h-8 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">// No technologies match your search parameters.</span>
                </div>
              </FadeInWhenVisible>
            ) : (
              <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill) => (
                    <motion.div
                      layout
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    >
                      <Tooltip>
                        <TooltipTrigger render={
                          <motion.div
                            whileHover="hover"
                            className="group p-6 rounded-2xl bg-card border border-border border-green-glow shadow-sm flex flex-col items-center justify-center gap-4 cursor-pointer relative overflow-hidden transition-all duration-300 min-h-[140px]"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.01] via-transparent to-lime-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            
                            {/* Centered Large Icon */}
                            <div className="p-3.5 bg-secondary rounded-xl flex items-center justify-center border border-border">
                              <motion.div
                                variants={{
                                  hover: { rotate: 8, scale: 1.1 }
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                              >
                                {getSkillIcon(skill.name)}
                              </motion.div>
                            </div>

                            {/* Name and Pulse Badge */}
                            <span className="text-xs font-bold text-foreground font-heading flex items-center gap-1.5 text-center">
                              {skill.name}
                              {skill.learning && (
                                <span className="relative flex h-2 w-2" title="Currently exploring">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                              )}
                            </span>
                          </motion.div>
                        } />
                        <TooltipContent>
                          <span>{skill.yearsOfExp}+ Yrs Experience</span>
                        </TooltipContent>
                      </Tooltip>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </TooltipProvider>
  );
}
