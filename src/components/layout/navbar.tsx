"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Home, Users, Image as ImageIcon, Calendar, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: Users },
  { name: "Gallery", href: "/gallery", icon: ImageIcon },
  { name: "Timeline", href: "/timeline", icon: Calendar },
  { name: "Chat", href: "/chat", icon: MessageSquare },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled ? "py-4" : "py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn(
          "flex items-center justify-between rounded-2xl transition-all duration-500",
          isScrolled 
            ? "glass px-6 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-white/10 dark:border-white/5" 
            : "px-2 py-2"
        )}>
          
          {/* Logo */}
          <Link href="/" className="group relative flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-accent text-white shadow-lg group-hover:neon-glow transition-all duration-300">
              <span className="font-outfit font-bold text-xl tracking-tighter">C</span>
            </div>
            <span className="hidden sm:inline-block font-outfit font-semibold tracking-tight text-lg">
              Chaudhary
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 rounded-full text-sm font-medium transition-colors",
                    isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            
            <Link 
              href="/login" 
              className="hidden md:inline-flex h-9 items-center justify-center rounded-full bg-white text-black dark:bg-white dark:text-black px-4 py-2 text-sm font-medium shadow transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Sign In
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden glass p-2 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ 
          height: isMobileMenuOpen ? "auto" : 0,
          opacity: isMobileMenuOpen ? 1 : 0
        }}
        className="md:hidden overflow-hidden"
      >
        <div className="container mx-auto px-4 pt-4">
          <div className="glass rounded-2xl p-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                  pathname === item.href 
                    ? "bg-primary/20 text-primary border border-primary/20" 
                    : "hover:bg-white/5"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <Link 
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-3 text-sm font-medium text-white shadow-lg"
            >
              Sign In
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
