/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { Users, Server, Zap, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Statistics() {
  const [stats, setStats] = useState([
    { id: "stat-1", label: "Active Builders", current: 0, target: 50, suffix: "K+", icon: <Users className="w-5 h-5 text-accent-blue" /> },
    { id: "stat-2", label: "Guaranteed Uptime", current: 0, target: 99.9, suffix: "%", decimals: 1, icon: <Server className="w-5 h-5 text-accent-violet" /> },
    { id: "stat-3", label: "Tasks Automated", current: 0, target: 12, suffix: "M+", icon: <Zap className="w-5 h-5 text-blue-400" /> },
    { id: "stat-4", label: "G2 Platform Rating", current: 0, target: 4.9, suffix: "/5", decimals: 1, icon: <Star className="w-5 h-5 text-amber-400 fill-amber-400/20" /> },
  ]);

  useEffect(() => {
    const duration = 1500; // 1.5s animation
    const steps = 60;
    const stepTime = duration / steps;
    let stepCount = 0;

    const interval = setInterval(() => {
      stepCount++;
      setStats((prevStats) =>
        prevStats.map((stat) => {
          const increment = stat.target / steps;
          const newValue = Math.min(stat.target, increment * stepCount);
          return {
            ...stat,
            current: stat.decimals ? parseFloat(newValue.toFixed(stat.decimals)) : Math.round(newValue),
          };
        })
      );

      if (stepCount >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-zinc-950 border-t border-b border-zinc-900/60 relative overflow-hidden">
      {/* Absolute grid decoration */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="text-center space-y-3 group cursor-pointer"
            >
              {/* Icon Holder */}
              <div className="inline-flex w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-850 items-center justify-center group-hover:border-zinc-700 group-hover:bg-zinc-850 transition-all duration-300">
                {stat.icon}
              </div>

              {/* Stat Value */}
              <div>
                <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  {stat.current}
                  <span className="text-accent-blue">{stat.suffix}</span>
                </span>
              </div>

              {/* Stat Label */}
              <div className="text-xs font-mono font-medium tracking-wider text-zinc-500 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
