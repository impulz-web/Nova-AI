/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function TrustedBy() {
  const logos = [
    {
      name: "ApexFlow",
      svg: (
        <svg className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 22h20L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8l-6 10h12l-6-10z" fill="currentColor" className="text-zinc-800/60 group-hover:text-zinc-700 transition-colors" />
        </svg>
      ),
    },
    {
      name: "Vectra",
      svg: (
        <svg className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M7 17l5-10 5 10" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 13h6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      name: "Quantic",
      svg: (
        <svg className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
          <path d="M2 12h20" />
        </svg>
      ),
    },
    {
      name: "SyncLayer",
      svg: (
        <svg className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
      ),
    },
    {
      name: "AuraDB",
      svg: (
        <svg className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 6v12" />
          <path d="M8 10h8" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-12 border-t border-b border-zinc-900/60 bg-zinc-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-mono tracking-widest text-zinc-500 uppercase mb-8">
          Trusted by high-performing tech organizations
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-16 lg:gap-24">
          {logos.map((logo) => (
            <motion.div
              key={logo.name}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              {logo.svg}
              <span className="font-display font-bold text-base text-zinc-500 group-hover:text-white transition-colors duration-200 tracking-tight">
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
