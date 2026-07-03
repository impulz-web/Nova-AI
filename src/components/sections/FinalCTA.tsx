/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Lock, MailCheck } from "lucide-react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid business email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section id="final-cta" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background radial spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] radial-glow opacity-30 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 lg:p-16 text-center shadow-2xl overflow-hidden">
          
          {/* Subtle mesh background effect */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]"></div>

          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950 border border-zinc-850">
              <Sparkles className="w-3.5 h-3.5 text-accent-blue animate-pulse" />
              <span className="text-[11px] font-mono font-bold text-zinc-300 tracking-wider uppercase">
                14-day free trial • No credit card required
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Ready to automate your operations? Start building in minutes.
            </h2>

            <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Join over 50,000+ engineers, product managers, and ops leaders who rely on NovaAI to process tasks, manage webhooks, and trigger workflows autonomously.
            </p>

            {/* Email form or Success message */}
            <div className="max-w-md mx-auto pt-4">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your business email"
                        className="flex-1 bg-zinc-950 text-xs sm:text-sm text-white border border-zinc-800 focus:border-accent-blue rounded-xl px-4 py-3.5 focus:outline-none transition-colors duration-200"
                        required
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-accent-blue hover:bg-blue-600 text-white font-medium text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-98 cursor-pointer"
                      >
                        Create Workspaces
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    {error && (
                      <p className="text-[11px] text-red-400 font-mono text-left pl-1">{error}</p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
                      <MailCheck className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-display">Check your inbox!</h4>
                      <p className="text-xs text-zinc-400 font-sans mt-1">
                        We've sent a magic registration token to <strong className="text-white font-mono">{email}</strong>.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom trust assurances */}
            <div className="pt-8 h-[1px] bg-zinc-800/80"></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[10px] text-zinc-500 font-mono">
              <div className="flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-zinc-500" />
                <span>AES-256 Envelope Encryption</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" />
                <span>GDPR & SOC2 Ready</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-zinc-500" />
                <span>Instant Cluster Spin Up</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
