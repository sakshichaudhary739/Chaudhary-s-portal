"use client";

import { motion } from "framer-motion";
import { Activity, Image as ImageIcon, MessageSquare, Plus } from "lucide-react";

const activities = [
  {
    id: 1,
    user: "Anjali",
    action: "added 5 new photos",
    target: "Summer Vacation 2026",
    time: "2 hours ago",
    icon: ImageIcon,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    id: 2,
    user: "Rahul",
    action: "commented on",
    target: "Grandpa's 80th Birthday",
    time: "5 hours ago",
    icon: MessageSquare,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    id: 3,
    user: "Sneha",
    action: "created an event",
    target: "Family Diwali Dinner",
    time: "1 day ago",
    icon: Plus,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

export function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass rounded-2xl p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-outfit text-xl font-bold text-white flex items-center gap-2">
          <Activity className="h-5 w-5 text-cyan-400" />
          Recent Activity
        </h2>
      </div>

      <div className="flex-1 relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-2 bottom-2 w-px bg-white/10" />

        <div className="space-y-6">
          {activities.map((item) => (
            <div key={item.id} className="relative flex gap-4">
              <div className={`relative z-10 w-12 h-12 rounded-full ${item.bg} flex items-center justify-center flex-shrink-0 border border-white/5`}>
                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm text-white/80">
                  <span className="font-semibold text-white">{item.user}</span>{" "}
                  <span className="text-white/60">{item.action}</span>{" "}
                  <span className="font-medium text-cyan-300 cursor-pointer hover:underline">{item.target}</span>
                </p>
                <p className="text-xs text-white/40 mt-1">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button className="mt-6 w-full py-2.5 rounded-xl border border-white/10 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-colors">
        View All Activity
      </button>
    </motion.div>
  );
}
