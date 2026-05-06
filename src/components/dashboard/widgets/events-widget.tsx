"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Rahul's 18th Birthday",
    date: "Aug 15, 2026",
    time: "7:00 PM",
    location: "Grand Hyatt, Mumbai",
    type: "birthday",
  },
  {
    id: 2,
    title: "Parents' 25th Anniversary",
    date: "Sep 02, 2026",
    time: "6:30 PM",
    location: "Chaudhary Villa",
    type: "anniversary",
  },
  {
    id: 3,
    title: "Family Diwali Dinner",
    date: "Nov 12, 2026",
    time: "8:00 PM",
    location: "Chaudhary Villa",
    type: "celebration",
  },
];

export function EventsWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-2xl p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-outfit text-xl font-bold text-white flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-rose-400" />
          Upcoming Events
        </h2>
        <button className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
          View Calendar
        </button>
      </div>

      <div className="flex-1 space-y-4">
        {events.map((event) => (
          <div key={event.id} className="group relative p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors duration-300">
            <div className="flex gap-4">
              <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-rose-500/10 text-rose-300 flex-shrink-0">
                <span className="text-xs font-medium uppercase tracking-wider">{event.date.split(" ")[0]}</span>
                <span className="text-lg font-bold font-outfit leading-none">{event.date.split(" ")[1].replace(",", "")}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white truncate group-hover:text-cyan-300 transition-colors">
                  {event.title}
                </h3>
                <div className="mt-1 flex items-center gap-3 text-xs text-white/50">
                  <span className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="h-3 w-3" /> {event.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
