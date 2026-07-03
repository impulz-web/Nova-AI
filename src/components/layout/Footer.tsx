/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Sparkles, Send, Github, Twitter, Linkedin, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  const footerLinks = {
    Company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#", badge: "We're hiring!" },
      { name: "Customers", href: "#testimonials" },
      { name: "Press Kit", href: "#" },
    ],
    Resources: [
      { name: "Documentation", href: "#" },
      { name: "System Status", href: "#", badge: "Operational" },
      { name: "Developer SDK", href: "#" },
      { name: "API Reference", href: "#" },
    ],
    Legal: [
      { name: "Terms of Service", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "SOC2 Compliance", href: "#" },
      { name: "SLA Guarantees", href: "#" },
    ],
  };

  return (
    <footer className="bg-bg-dark border-t border-zinc-900 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Top Grid: Logo, Sitemap, Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Logo Column (col-span-4) */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-blue to-accent-violet p-[1px]">
                <div className="flex items-center justify-center w-full h-full bg-bg-dark rounded-[7px]">
                  <Sparkles className="w-4 h-4 text-accent-blue" />
                </div>
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                Nova<span className="text-accent-blue">AI</span>
              </span>
            </a>
            <p className="text-zinc-500 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
              The premium, secure AI productivity and task orchestration engine. Built from the ground up for high-throughput enterprise teams.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Github Profile" className="p-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter Profile" className="p-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn Profile" className="p-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Sitemaps (col-span-5) */}
          <div className="md:col-span-5 grid grid-cols-3 gap-4">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  {category}
                </h4>
                <ul className="space-y-2 text-xs">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-zinc-500 hover:text-white transition-colors duration-200 flex flex-col sm:flex-row sm:items-center gap-1 group"
                      >
                        <span>{link.name}</span>
                        {link.badge && (
                          <span className="inline-block text-[8px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-850">
                            {link.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Column (col-span-3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Newsletter Subscription
            </h4>
            <p className="text-zinc-500 font-sans text-xs leading-relaxed">
              Stay updated on product announcements, compliance logs, and rate limit optimizations.
            </p>

            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form
                  key="subscribe-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter email"
                    required
                    className="flex-1 min-w-0 bg-zinc-950 border border-zinc-850 focus:border-accent-blue rounded-lg text-xs text-white px-2.5 py-2 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-accent-blue hover:bg-blue-600 rounded-lg text-white transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-400 font-mono">
                    Subscribed successfully!
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-mono">
          <span>&copy; {new Date().getFullYear()} NovaAI Technologies Inc. All rights reserved.</span>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400 cursor-pointer">Security Audits</span>
            <span>•</span>
            <span className="hover:text-zinc-400 cursor-pointer">Data Residency</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
