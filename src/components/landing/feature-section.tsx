"use client";

import { motion } from "framer-motion";
import { Users, ImageIcon, Calendar, Shield, Cpu, MessageSquare } from "lucide-react";

const features = [
  {
    title: "Family Dashboard",
    description: "A personalized, widget-based dashboard keeping you updated with real-time family news.",
    icon: Users,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Cinematic Gallery",
    description: "Immersive masonry layout with AI-powered hover effects for your precious memories.",
    icon: ImageIcon,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Smart Timeline",
    description: "Scroll-based storytelling of family milestones, powered by GSAP animations.",
    icon: Calendar,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Real-time Chat",
    description: "Stay connected with secure, real-time messaging, complete with typing indicators.",
    icon: MessageSquare,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Secure Vault",
    description: "Enterprise-grade security for shared family documents and financial trackers.",
    icon: Shield,
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    title: "Interactive Tree",
    description: "Explore your lineage with a fully interactive, zooming and panning family tree.",
    icon: Cpu,
    gradient: "from-rose-500 to-red-500",
  },
];

export function FeatureSection() {
  return (
    <section className="relative py-24 z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-outfit text-3xl md:text-5xl font-bold mb-4"
          >
            Premium Features
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            Designed for elegance, built for connection. Everything you need in one beautiful space.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl relative overflow-hidden group"
            >
              {/* Hover gradient background effect */}
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 ease-out pointer-events-none z-0" />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${feature.gradient} shadow-lg text-white group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-outfit text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
