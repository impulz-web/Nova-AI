/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Clock, TrendingUp, Brain, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function Benefits() {
  const benefits = [
    {
      id: "ben-1",
      icon: <Clock className="w-5 h-5 text-accent-blue" />,
      title: "Save Time",
      metric: "18 hrs",
      subMetric: "Saved per employee / week",
      description: "Automate repetitive workflows, chat coordination logs, and ticket tracking automatically. Reclaim deep focus hours for high-value strategic execution.",
    },
    {
      id: "ben-2",
      icon: <TrendingUp className="w-5 h-5 text-accent-violet" />,
      title: "Increase Productivity",
      metric: "4.2x",
      subMetric: "Increase in flow velocity",
      description: "Scale processing power without adding headcount. Nova runs 24/7 background cron schedules, webhook triggers, and autonomous task queues.",
    },
    {
      id: "ben-3",
      icon: <Brain className="w-5 h-5 text-emerald-400" />,
      title: "Better Decisions",
      metric: "99.2%",
      subMetric: "AI accuracy & sentiment rate",
      description: "Leverage advanced analytics summaries, semantic indexing, and automated anomalies notifications to avoid platform bottlenecks proactively.",
    },
  ];

  return (
    <section id="benefits" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] radial-glow-subtle pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-blue uppercase">
            Platform Yield
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Drive outcomes that redefine your bottom line.
          </h2>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            Stop relying on vague promises. NovaAI delivers concrete, quantifiable business benefits designed to enhance automation velocity and save costs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:bg-zinc-900/60 transition-all duration-300 border-glow"
            >
              <div className="space-y-6">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-850 flex items-center justify-center">
                    {benefit.icon}
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">Nova Core v2.0</span>
                </div>

                {/* Big Metric Display */}
                <div>
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                    {benefit.metric}
                  </div>
                  <div className="text-xs font-semibold text-zinc-400 mt-1.5 font-mono">
                    {benefit.subMetric}
                  </div>
                </div>

                {/* Content description */}
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-white tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-zinc-400 font-sans text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>

              {/* Bottom detail decorative element */}
              <div className="h-[1px] bg-zinc-800/80 my-6"></div>
              <div className="flex items-center justify-between text-xs text-zinc-500 font-mono group-hover:text-zinc-300 transition-colors">
                <span>Outcome verified</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
