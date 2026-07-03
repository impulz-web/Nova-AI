/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: "test-1",
      name: "Marcus Vance",
      role: "VP of Engineering",
      company: "ApexFlow Technologies",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
      content: "NovaAI revolutionized how our DevOps team coordinates emergency outages. The integration with Slack and Jira took less than 10 minutes, and the automated AI triggers have reduced our Mean Time to Resolution by 48%. Worth every single penny.",
      rating: 5,
    },
    {
      id: "test-2",
      name: "Sophia Sterling",
      role: "Head of Operations",
      company: "Quantic Stream",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
      content: "I was skeptical about AI-driven workflows at first, but Nova's visual builder is incredibly reliable. We automate invoice parsing, internal reporting, and schedule syncs effortlessly. It feels like having an extra team of full-time operators.",
      rating: 5,
    },
    {
      id: "test-3",
      name: "Jonathan Cole",
      role: "Co-Founder & CTO",
      company: "AuraDB Inc.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
      content: "With NovaAI, our smart alerting schedules are entirely self-correcting. When high-cpu logs trigger an anomaly, Nova's sandbox evaluates rate limit pools and spins down dormant nodes. The developer experience is absolutely exceptional.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] radial-glow opacity-25 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-violet uppercase">
            Customer Praise
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trusted by the world's most innovative builders.
          </h2>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            Don't just take our word for it. Hear from engineering and operations leaders who have transformed their task speed using NovaAI's secure automation suite.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:bg-zinc-900/60 transition-all duration-300 border-glow"
            >
              {/* Quote Mark Icon */}
              <div className="absolute top-6 right-6 opacity-[0.03] text-white group-hover:opacity-[0.06] transition-opacity">
                <Quote className="w-16 h-16 fill-current" />
              </div>

              {/* Review Content */}
              <div className="space-y-6">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-zinc-300 font-sans text-sm leading-relaxed relative z-10 italic">
                  "{test.content}"
                </p>
              </div>

              {/* User Bio Footer */}
              <div>
                <div className="h-[1px] bg-zinc-800/80 my-6"></div>
                <div className="flex items-center gap-4">
                  <img
                    src={test.avatar}
                    referrerPolicy="no-referrer"
                    alt={test.name}
                    className="w-10 h-10 rounded-full border border-zinc-800 object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white font-display tracking-tight">
                      {test.name}
                    </h4>
                    <p className="text-xs text-zinc-500 font-sans">
                      {test.role}, <span className="text-zinc-400 font-semibold">{test.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
