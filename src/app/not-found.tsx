"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden px-6 py-24">
      {/* Background Aurora glowing blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/[0.02] dark:bg-emerald-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="text-center flex flex-col items-center gap-6 max-w-md relative z-10">
        
        {/* Floating Code badge */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 rounded-2xl bg-card border border-border border-green-glow shadow-sm flex items-center justify-center mb-4"
        >
          <span className="text-3xl font-extrabold text-primary font-mono">404</span>
        </motion.div>

        <h1 className="text-4xl font-bold tracking-tight text-foreground font-heading">
          Endpoint Not Found
        </h1>

        <p className="text-muted-foreground text-sm leading-relaxed">
          The requested route was not matched or does not exist in our static application routing. Let's redirect back to safety.
        </p>

        <div className="mt-4 flex flex-col sm:flex-row gap-3 w-full justify-center">
          <Link href="/">
            <Button className="w-full sm:w-auto bg-gradient-green text-white font-semibold hover:opacity-90 shadow-green-glow cursor-pointer rounded-xl py-5 px-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Take Me Home
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
