"use client";

import { motion } from "framer-motion";
import { StickyNote, Plus } from "lucide-react";

const notes = [
  {
    id: 1,
    title: "Grocery List",
    content: "Milk, Bread, Eggs, Paneer, Rice",
    author: "Mom",
    color: "bg-yellow-500/20 border-yellow-500/30",
  },
  {
    id: 2,
    title: "Flight to Delhi",
    content: "Vistara UK902 at 10:00 AM. Terminal 2.",
    author: "Dad",
    color: "bg-blue-500/20 border-blue-500/30",
  },
  {
    id: 3,
    title: "Weekend Plan",
    content: "Movie night on Saturday. Don't forget popcorn!",
    author: "Rahul",
    color: "bg-pink-500/20 border-pink-500/30",
  },
];

export function NotesWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass rounded-2xl p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-outfit text-xl font-bold text-white flex items-center gap-2">
          <StickyNote className="h-5 w-5 text-yellow-400" />
          Family Notes
        </h2>
        <button className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 gap-4">
        {notes.map((note) => (
          <div key={note.id} className={`p-4 rounded-xl border ${note.color} backdrop-blur-md relative overflow-hidden group`}>
            <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider bg-black/20 px-2 py-1 rounded-md">
                {note.author}
              </span>
            </div>
            <h3 className="font-semibold text-white mb-1 text-sm">{note.title}</h3>
            <p className="text-white/70 text-xs leading-relaxed">{note.content}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
