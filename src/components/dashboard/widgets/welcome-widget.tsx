"use client";

import { motion } from "framer-motion";
import { Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function WelcomeWidget() {
  const [greeting, setGreeting] = useState("Good day");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }));
      setDate(now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
      
      const hour = now.getHours();
      if (hour < 12) setGreeting("Good morning");
      else if (hour < 18) setGreeting("Good afternoon");
      else setGreeting("Good evening");
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000 * 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden"
    >
      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-full blur-2xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/70 mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Family Network Online
          </motion.div>
          
          <h1 className="font-outfit text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">
            {greeting}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Admin</span>
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-md">
            Here&apos;s what&apos;s happening in the Chaudhary family today. You have 3 new notifications.
          </p>
        </div>

        <div className="flex items-center gap-6 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/5 self-start md:self-center">
          <div className="text-right">
            <div className="font-outfit text-2xl font-bold text-white tracking-wider">{time || "12:00 PM"}</div>
            <div className="text-xs text-white/50">{date || "Monday, Jan 1"}</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 text-yellow-300 rounded-xl">
              <Sun className="h-6 w-6" />
            </div>
            <div>
              <div className="font-bold text-white">72°F</div>
              <div className="text-xs text-white/50">Sunny</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
