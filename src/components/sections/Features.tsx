/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Brain, Zap, Layout, BarChart3, ShieldCheck, Users } from "lucide-react";

export default function Features() {
  const features = [
    {
      id: "feat-1",
      icon: <Brain className="w-5 h-5 text-accent-blue" />,
      title: "AI Task Orchestration",
      description: "Intelligent scheduling and natural language actions that dynamically configure your tools and synchronize execution with full multi-agent memory pools.",
      badge: "Popular",
    },
    {
      id: "feat-2",
      icon: <Zap className="w-5 h-5 text-accent-violet" />,
      title: "Instant Sync Triggers",
      description: "Trigger automations across multiple Slack channels, Gmail accounts, and databases simultaneously. Low latency guaranteed under 4ms.",
    },
    {
      id: "feat-3",
      icon: <Layout className="w-5 h-5 text-blue-400" />,
      title: "Custom Workspace Builders",
      description: "Drag-and-drop workspace nodes to craft personalized flow layouts, monitoring consoles, and data pipelines without touching a single line of code.",
    },
    {
      id: "feat-4",
      icon: <BarChart3 className="w-5 h-5 text-violet-400" />,
      title: "Autonomous Analytics",
      description: "Derive predictive growth statistics, monitor latency trends, and receive instant anomaly reports with advanced machine-learning summaries.",
      badge: "New",
    },
    {
      id: "feat-5",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: "Enterprise Compliance",
      description: "Bank-grade data encryption at rest and in transit. Standardized compliance support with HIPAA, GDPR, SOC2 Type II, and automatic auditing records.",
    },
    {
      id: "feat-6",
      icon: <Users className="w-5 h-5 text-amber-400" />,
      title: "Team Collaboration Rails",
      description: "Coordinate on automations, view real-time changes in a unified shared environment, and assign custom role permission sets with a click.",
    },
  ];

  return (
    <section id="features" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full radial-glow-subtle pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-blue uppercase">
            Platform Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Designed for high-throughput business logic.
          </h2>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            Stop stitching apps together with fragile connections. Build powerful workflows, generate reports, and process critical logic automatically on our secure core.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 hover:bg-zinc-900/80 transition-all duration-300 border-glow"
            >
              {/* Badge */}
              {feature.badge && (
                <span className="absolute top-6 right-6 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue">
                  {feature.badge}
                </span>
              )}

              {/* Icon Frame */}
              <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center mb-6 group-hover:border-zinc-700 group-hover:bg-zinc-900 transition-colors">
                {feature.icon}
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-semibold text-lg text-white mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-zinc-400 font-sans text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
