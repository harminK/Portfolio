"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, ArrowUpRight, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Tech Stack", href: "/tech-stack" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "py-3 bg-background/85 backdrop-blur-md border-border shadow-sm"
          : "py-5 bg-transparent border-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            whileHover="hover"
            className="flex items-center gap-2 select-none"
          >
            <motion.div
              variants={{
                hover: { rotate: 360, scale: 1.1 }
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative w-8 h-8 rounded-lg bg-gradient-green p-[1px] flex items-center justify-center overflow-hidden flex-shrink-0"
            >
              <div className="w-full h-full bg-card rounded-[7px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                <span className="text-sm font-bold bg-gradient-green bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
                  HK
                </span>
              </div>
            </motion.div>
            
            <span className="text-lg font-bold tracking-tight text-foreground flex items-center overflow-hidden">
              <span>Harmin</span>
              <motion.span
                variants={{
                  hover: { width: "auto", opacity: 1, marginLeft: "5px" }
                }}
                initial={{ width: 0, opacity: 0, marginLeft: "0px" }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="overflow-hidden whitespace-nowrap text-gradient-green font-heading"
              >
                Kalathiya
              </motion.span>
              <span className="text-primary">.</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md hover:text-foreground",
                  isActive ? "text-primary font-semibold" : "text-muted-foreground"
                )}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 bg-secondary border border-border/60 rounded-md -z-10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Toggle */}
        <div className="hidden md:flex items-center gap-4">
          {/* Theme Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-muted-foreground hover:text-foreground cursor-pointer rounded-xl"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-500" />
            ) : (
              <Moon className="w-4 h-4 text-emerald-600" />
            )}
            <span className="sr-only">Toggle Theme</span>
          </Button>

          <a href="/resume.pdf" download="Harmin_Kalathiya_Resume.pdf" className="inline-block">
            <Button
              variant="outline"
              size="sm"
              className="border-border text-foreground hover:bg-secondary hover:border-primary/45 cursor-pointer rounded-xl"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </Button>
          </a>
        </div>

        {/* Mobile Navbar controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-muted-foreground hover:text-foreground cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-500" />
            ) : (
              <Moon className="w-4 h-4 text-emerald-600" />
            )}
            <span className="sr-only">Toggle Theme</span>
          </Button>

          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary cursor-pointer">
                  <Menu className="w-6 h-6" />
                </Button>
              }
            />
            <SheetContent side="right" className="bg-white/95 dark:bg-[#0E1A15]/95 backdrop-blur-xl border-l border-border dark:border-emerald-500/20 text-foreground w-[300px] flex flex-col justify-between p-6">
              <div>
                <SheetHeader className="text-left mb-10">
                  <SheetTitle className="text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-green p-[1px] flex items-center justify-center">
                      <div className="w-full h-full bg-card rounded-[7px] flex items-center justify-center">
                        <span className="text-xs font-bold text-gradient-green">HK</span>
                      </div>
                    </div>
                    <span className="font-bold tracking-tight text-lg">
                      Harmin<span className="text-primary">.</span>
                    </span>
                  </SheetTitle>
                </SheetHeader>
                
                <nav className="flex flex-col gap-2.5">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={cn(
                          "text-sm font-semibold py-3 px-4 rounded-xl border transition-all duration-200 flex items-center justify-between group",
                          isActive
                            ? "bg-gradient-green/10 border-primary/20 text-primary font-bold shadow-green-glow/5"
                            : "bg-transparent border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/40 hover:border-border/30"
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className={cn(
                          "w-4 h-4 opacity-0 -translate-x-1 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
                          isActive && "opacity-100 translate-x-0 translate-y-0 text-primary"
                        )} />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-border/50">
                <a
                  href="/resume.pdf"
                  download="Harmin_Kalathiya_Resume.pdf"
                  onClick={() => setIsMobileOpen(false)}
                  className="block w-full"
                >
                  <Button className="w-full bg-gradient-green text-white hover:opacity-90 shadow-green-glow py-5 rounded-xl font-bold tracking-wide">
                    Download Resume
                    <ArrowUpRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
