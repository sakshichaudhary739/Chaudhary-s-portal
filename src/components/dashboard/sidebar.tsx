"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Network, 
  Image as ImageIcon, 
  Clock, 
  MessageSquare, 
  Settings,
  LogOut
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Family Tree", href: "/dashboard/family-tree", icon: Network },
  { name: "Gallery", href: "/dashboard/gallery", icon: ImageIcon },
  { name: "Timeline", href: "/dashboard/timeline", icon: Clock },
  { name: "Chat", href: "/dashboard/chat", icon: MessageSquare },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-4 top-24 bottom-4 w-20 lg:w-64 glass rounded-2xl z-40 transition-all duration-300">
        <div className="flex flex-col h-full py-6 px-4">
          <div className="flex-1 space-y-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              
              return (
                <Link key={item.name} href={item.href} className="block relative">
                  <div className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? "bg-white/10 text-white shadow-lg shadow-black/20" 
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}>
                    <item.icon className={`h-6 w-6 flex-shrink-0 transition-colors ${isActive ? "text-cyan-400" : ""}`} />
                    <span className="hidden lg:block font-medium tracking-wide">
                      {item.name}
                    </span>
                    
                    {isActive && (
                      <motion.div 
                        layoutId="active-nav-desktop"
                        className="absolute inset-0 rounded-xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 pointer-events-none"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-auto pt-4 border-t border-white/10">
            <button 
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex items-center gap-4 px-3 py-3 rounded-xl w-full text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
            >
              <LogOut className="h-6 w-6 flex-shrink-0" />
              <span className="hidden lg:block font-medium tracking-wide">
                Sign Out
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Dock */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 glass rounded-2xl z-40 px-2 py-2">
        <div className="flex items-center justify-between">
          {navItems.slice(0, 5).map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            
            return (
              <Link key={item.name} href={item.href} className="relative p-3">
                <item.icon className={`h-6 w-6 transition-colors ${
                  isActive ? "text-cyan-400" : "text-white/60 hover:text-white"
                }`} />
                {isActive && (
                  <motion.div 
                    layoutId="active-nav-mobile"
                    className="absolute inset-0 rounded-xl border border-cyan-500/30 bg-gradient-to-t from-cyan-500/20 to-transparent pointer-events-none"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
