"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export function Footer() {
  const [showBackToTop, setShowBackToTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-background border-t border-border text-muted-foreground py-12 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-emerald-500/[0.02] dark:bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & Intro */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-8 h-8 rounded bg-gradient-green p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-card rounded-[3px] flex items-center justify-center">
                  <span className="text-sm font-bold bg-gradient-green bg-clip-text text-transparent">HK</span>
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Harmin<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Full Stack Developer constructing responsive, clean-code web products for companies and clients.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-foreground font-bold text-sm tracking-wider uppercase font-mono text-gradient-green">// Quick Links</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-primary transition-colors">Experience</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-primary transition-colors">Projects</Link>
              </li>
              <li>
                <Link href="/tech-stack" className="hover:text-primary transition-colors">Tech Stack</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h3 className="text-foreground font-bold text-sm tracking-wider uppercase font-mono text-gradient-green">// Contact Info</h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href="mailto:harmin.dev@example.com" className="flex items-center gap-2.5 hover:text-foreground transition-colors">
                <Mail className="w-4 h-4 text-primary" />
                <span>harminkalathiya@gmail.com</span>
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2.5 hover:text-foreground transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                <span>+91 97239 22145</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Gujarat, India</span>
              </div>
            </div>
          </div>

          {/* Socials & Resume */}
          <div className="flex flex-col gap-4">
            <h3 className="text-foreground font-bold text-sm tracking-wider uppercase font-mono text-gradient-green">// Social Networks</h3>
            <div className="flex items-center gap-3">
              <a href="https://github.com/harminK" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-accent border border-border rounded-xl hover:bg-primary/10 hover:text-primary transition-all text-muted-foreground">
                <FaGithub className="w-4.5 h-4.5" />
              </a>
              <a href="https://www.linkedin.com/in/harmin-kalathiya-03058a297" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-accent border border-border rounded-xl hover:bg-primary/10 hover:text-primary transition-all text-muted-foreground">
                <FaLinkedin className="w-4.5 h-4.5" />
              </a>
              <a href="https://www.instagram.com/mr._h.k_?igsh=NWJ4YmhicnN1Y21s" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-accent border border-border rounded-xl hover:bg-primary/10 hover:text-primary transition-all text-muted-foreground">
                <FaInstagram className="w-4.5 h-4.5" />
              </a>
            </div>
            <a href="/resume.pdf" download="Harmin_Kalathiya_Resume.pdf" className="mt-2 block">
              <Button size="sm" className="bg-gradient-green text-white w-full max-w-[200px] cursor-pointer rounded-xl py-5 font-bold shadow-green-glow hover:opacity-90">
                Download Resume
              </Button>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-border w-full mb-8" />

        {/* Bottom copyright & Back-to-top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground/60">
          <span>&copy; {new Date().getFullYear()} Harmin Kalathiya. All rights reserved.</span>
          <span>Designed with premium theme toggle & custom layout.</span>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-gradient-green text-white rounded-full shadow-green-glow hover:-translate-y-0.5 z-40 focus:outline-none cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
