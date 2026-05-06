"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, User, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const passwordRules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One number", test: (p: string) => /\d/.test(p) },
];

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!passwordRules.every((r) => r.test(password))) {
      setError("Password does not meet all requirements.");
      return;
    }

    setLoading(true);
    // Simulate API call — will wire to Prisma in Phase 9
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    router.push("/verify-otp?email=" + encodeURIComponent(email));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl shadow-black/40">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Header */}
        <div className="mb-7 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/30 to-purple-500/20 border border-cyan-500/30 shadow-lg shadow-cyan-500/20"
          >
            <User className="h-7 w-7 text-cyan-300" />
          </motion.div>
          <h1 className="font-outfit text-2xl font-bold text-white">Join the family</h1>
          <p className="mt-1.5 text-sm text-white/50">Create your Chaudhary Portal account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" id="signup-form">
          {/* Full name */}
          <div className="space-y-1.5">
            <label htmlFor="signup-name" className="text-xs font-medium text-white/60 uppercase tracking-wider">Full Name</label>
            <div className="relative group">
              <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30 group-focus-within:text-cyan-400 transition-colors" />
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dolly Chaudhary"
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder-white/25 outline-none transition-all focus:border-cyan-500/60 focus:bg-white/10 focus:ring-1 focus:ring-cyan-500/40"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="signup-email" className="text-xs font-medium text-white/60 uppercase tracking-wider">Email Address</label>
            <div className="relative group">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30 group-focus-within:text-cyan-400 transition-colors" />
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@chaudhary.family"
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder-white/25 outline-none transition-all focus:border-cyan-500/60 focus:bg-white/10 focus:ring-1 focus:ring-cyan-500/40"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label htmlFor="signup-password" className="text-xs font-medium text-white/60 uppercase tracking-wider">Password</label>
            <div className="relative group">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30 group-focus-within:text-cyan-400 transition-colors" />
              <input
                id="signup-password"
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-12 text-sm text-white placeholder-white/25 outline-none transition-all focus:border-cyan-500/60 focus:bg-white/10 focus:ring-1 focus:ring-cyan-500/40"
              />
              <button type="button" id="signup-toggle-pass" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors">
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {/* Password strength indicators */}
            {password.length > 0 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-1 pt-1">
                {passwordRules.map((rule) => (
                  <div key={rule.label} className="flex items-center gap-2">
                    <CheckCircle2 className={`h-3.5 w-3.5 transition-colors ${rule.test(password) ? "text-emerald-400" : "text-white/20"}`} />
                    <span className={`text-xs transition-colors ${rule.test(password) ? "text-emerald-300" : "text-white/30"}`}>{rule.label}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Confirm password */}
          <div className="space-y-1.5">
            <label htmlFor="signup-confirm-password" className="text-xs font-medium text-white/60 uppercase tracking-wider">Confirm Password</label>
            <div className="relative group">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30 group-focus-within:text-cyan-400 transition-colors" />
              <input
                id="signup-confirm-password"
                type={showConfirm ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full rounded-xl border bg-white/5 py-3 pl-10 pr-12 text-sm text-white placeholder-white/25 outline-none transition-all focus:bg-white/10 focus:ring-1 ${
                  confirmPassword.length > 0 && password !== confirmPassword
                    ? "border-red-500/50 focus:border-red-500/70 focus:ring-red-500/30"
                    : "border-white/10 focus:border-cyan-500/60 focus:ring-cyan-500/40"
                }`}
              />
              <button type="button" id="signup-toggle-confirm" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors">
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </motion.div>
          )}

          {/* Submit */}
          <button
            id="signup-submit"
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/35 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 mt-2"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Create Account <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/30">already a member?</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <p className="text-center text-sm text-white/40">
          <Link href="/login" className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors">Sign in instead</Link>
        </p>
      </div>
    </motion.div>
  );
}
