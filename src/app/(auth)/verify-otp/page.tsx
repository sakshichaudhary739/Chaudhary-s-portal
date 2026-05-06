"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import Link from "next/link";

const OTP_LENGTH = 6;

function OTPVerifyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "your email";

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendCooldown, setResendCooldown] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Resend countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // take last char
    setOtp(newOtp);
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    const newOtp = [...otp];
    for (let i = 0; i < pasted.length; i++) newOtp[i] = pasted[i];
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      setError("Please enter the complete 6-digit code.");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate verification — wire to real API in Phase 9
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    // Mock: any code works for now
    router.push("/login?verified=1");
  };

  const handleResend = async () => {
    setResendCooldown(60);
    setOtp(Array(OTP_LENGTH).fill(""));
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every((d) => d !== "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl shadow-black/40">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Header */}
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 border border-emerald-500/30 shadow-lg shadow-emerald-500/20"
          >
            <ShieldCheck className="h-7 w-7 text-emerald-300" />
          </motion.div>
          <h1 className="font-outfit text-2xl font-bold text-white">Verify your email</h1>
          <p className="mt-2 text-sm text-white/50">
            We sent a 6-digit code to
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white/80 truncate px-4">{email}</p>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleVerify} className="space-y-6" id="otp-verify-form">
          {/* OTP Inputs */}
          <div className="flex items-center justify-center gap-2.5" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <motion.input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                id={`otp-input-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.07 }}
                className={`h-14 w-11 rounded-xl border text-center text-xl font-bold text-white outline-none transition-all duration-200 bg-white/5 backdrop-blur-sm
                  ${digit
                    ? "border-emerald-500/50 bg-emerald-500/10 shadow-md shadow-emerald-500/10"
                    : "border-white/10 focus:border-emerald-500/60 focus:bg-white/10 focus:ring-1 focus:ring-emerald-500/40"
                  }`}
              />
            ))}
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300 text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Verify button */}
          <button
            id="otp-verify-submit"
            type="submit"
            disabled={loading || !isComplete}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] hover:shadow-emerald-500/35 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify & Continue"}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>
        </form>

        {/* Resend */}
        <div className="mt-6 text-center">
          {resendCooldown > 0 ? (
            <p className="text-sm text-white/30">
              Resend code in <span className="text-white/50 font-mono font-medium tabular-nums">{resendCooldown}s</span>
            </p>
          ) : (
            <button
              id="otp-resend-btn"
              onClick={handleResend}
              className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Resend code
            </button>
          )}
        </div>

        <div className="mt-5 flex justify-center">
          <Link href="/login" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to sign in
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function VerifyOTPPage() {
  return (
    <Suspense>
      <OTPVerifyContent />
    </Suspense>
  );
}
