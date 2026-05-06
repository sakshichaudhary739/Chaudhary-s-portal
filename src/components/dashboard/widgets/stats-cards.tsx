"use client";

import { motion } from "framer-motion";
import { Users, CalendarHeart, Image as ImageIcon, Wallet } from "lucide-react";

const stats = [
  {
    title: "Family Members",
    value: "24",
    change: "+2 this year",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
    iconColor: "text-cyan-300",
    bgLight: "bg-cyan-500/10",
  },
  {
    title: "Upcoming Events",
    value: "3",
    change: "Next: Rahul's Bday",
    icon: CalendarHeart,
    color: "from-pink-500 to-rose-500",
    iconColor: "text-rose-300",
    bgLight: "bg-rose-500/10",
  },
  {
    title: "Gallery Memories",
    value: "1,204",
    change: "+12 this month",
    icon: ImageIcon,
    color: "from-purple-500 to-indigo-500",
    iconColor: "text-purple-300",
    bgLight: "bg-purple-500/10",
  },
  {
    title: "Family Fund",
    value: "$4,500",
    change: "Target: $10,000",
    icon: Wallet,
    color: "from-emerald-500 to-teal-500",
    iconColor: "text-emerald-300",
    bgLight: "bg-emerald-500/10",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
          className="glass rounded-2xl p-5 relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          {/* Subtle gradient hover effect */}
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
          
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${stat.bgLight} border border-white/5`}>
              <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
            </div>
          </div>
          
          <div>
            <h3 className="text-white/60 text-sm font-medium mb-1">{stat.title}</h3>
            <div className="font-outfit text-3xl font-bold text-white tracking-tight mb-1">
              {stat.value}
            </div>
            <p className="text-xs text-white/40">{stat.change}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
