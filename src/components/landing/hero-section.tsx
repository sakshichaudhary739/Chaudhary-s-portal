"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const ParticleBackground = dynamic(
  () => import("@/components/three/particle-background").then(mod => mod.ParticleBackground),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <ParticleBackground />
      
      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Welcome to the Next Generation
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-outfit text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl mb-8"
        >
          Chaudhary <br />
          <span className="text-gradient">Family Portal</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl mb-10"
        >
          A premium, futuristic space to connect, share memories, and manage family events in style. Experience the luxury cyber-glass interface.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-all hover:scale-105 hover:neon-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center gap-2">
              Enter Portal <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Link>
          <Link
            href="/about"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full glass px-8 py-4 text-sm font-medium transition-colors hover:bg-white/10 dark:hover:bg-white/5"
          >
            Explore Features
          </Link>
        </motion.div>
      </div>

      {/* Floating abstract geometric shapes could go here */}
    </section>
  );
}
