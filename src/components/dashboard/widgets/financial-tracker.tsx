"use client";

import { motion } from "framer-motion";
import { Wallet, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', total: 1200 },
  { name: 'Feb', total: 2100 },
  { name: 'Mar', total: 1800 },
  { name: 'Apr', total: 2400 },
  { name: 'May', total: 3500 },
  { name: 'Jun', total: 4500 },
];

export function FinancialTracker() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass rounded-2xl p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-outfit text-xl font-bold text-white flex items-center gap-2">
            <Wallet className="h-5 w-5 text-emerald-400" />
            Family Fund
          </h2>
          <p className="text-xs text-white/50 mt-1">Shared contribution goal</p>
        </div>
        <div className="text-right">
          <div className="font-outfit text-2xl font-bold text-white">$4,500</div>
          <div className="text-xs text-emerald-400 flex items-center justify-end gap-1">
            <TrendingUp className="h-3 w-3" /> +$1,000 this month
          </div>
        </div>
      </div>

      <div className="flex-1 w-full h-[200px] mt-4 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#10b981' }}
            />
            <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
