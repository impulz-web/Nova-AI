/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Check, ShieldAlert, ShieldCheck } from "lucide-react";

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually");

  const plans = [
    {
      id: "plan-starter",
      name: "Starter",
      price: billingPeriod === "monthly" ? "29" : "23",
      period: "/ mo",
      description: "Perfect for developers and small project teams automating their first business loops.",
      features: [
        "Up to 5 active visual flows",
        "10,000 automated actions / mo",
        "Basic trigger integrations",
        "Standard execution latency (12ms)",
        "Email & Discord community support",
      ],
      cta: "Get Started Free",
      popular: false,
    },
    {
      id: "plan-pro",
      name: "Professional",
      price: billingPeriod === "monthly" ? "99" : "79",
      period: "/ mo",
      description: "Our most popular tier. Advanced AI assistant queries and deep multi-variable flows.",
      features: [
        "Unlimited visual workflow nodes",
        "150,000 automated actions / mo",
        "Autonomous AI Assistant sandbox access",
        "Low-latency triggers (<4ms)",
        "Team collaboration rails (up to 5 seats)",
        "Priority 24/7 Slack support channel",
        "Access to advanced custom database nodes",
      ],
      cta: "Start 14-day Free Trial",
      popular: true,
    },
    {
      id: "plan-enterprise",
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For high-throughput enterprise platforms demanding bank-grade auditing standards.",
      features: [
        "Unlimited automated actions",
        "Dedicated isolated compute instances",
        "SOC2 Type II & HIPAA audit trail logs",
        "Custom solution engineer onboarding",
        "Active single sign-on (SSO) and SAML",
        "99.9% uptime Service Level Agreement (SLA)",
        "Custom API integration builders",
      ],
      cta: "Contact Solutions",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 sm:py-32 relative border-t border-zinc-900 bg-zinc-950/20">
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] radial-glow-subtle pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-blue uppercase">
            Flexible Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Plans built to scale with your platform.
          </h2>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            Whether you are self-funding a weekend project or running a global enterprise cloud, we have a plan suited to your operational volume.
          </p>

          {/* Billing Period Toggle */}
          <div className="pt-6 flex justify-center items-center gap-3">
            <span className={`text-xs font-mono transition-colors duration-200 ${billingPeriod === "monthly" ? "text-white" : "text-zinc-500"}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "annually" : "monthly")}
              className="relative w-12 h-6 bg-zinc-800 rounded-full p-1 transition-all duration-300 cursor-pointer"
              aria-label="Toggle billing interval"
            >
              <div
                className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 transform ${
                  billingPeriod === "annually" ? "translate-x-6 bg-accent-blue" : "translate-x-0"
                }`}
              />
            </button>
            <span className={`text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 ${billingPeriod === "annually" ? "text-white" : "text-zinc-500"}`}>
              Annually
              <span className="text-[10px] font-semibold text-accent-blue bg-accent-blue/10 border border-accent-blue/20 px-2 py-0.5 rounded-full font-mono">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-zinc-900 border-2 border-accent-blue shadow-2xl p-6 sm:p-8"
                  : "bg-zinc-900/40 border border-zinc-800 p-6 sm:p-8"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-mono font-bold tracking-wider px-3.5 py-1 rounded-full bg-accent-blue border border-blue-400 text-white shadow-lg">
                  MOST POPULAR
                </span>
              )}

              {/* Top part */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-white tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="text-zinc-400 font-sans text-xs sm:text-sm mt-2 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                {/* Pricing display */}
                <div className="flex items-baseline gap-1 text-white">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                    {plan.price !== "Custom" && "$"}
                    {plan.price}
                  </span>
                  <span className="text-sm text-zinc-500 font-mono">
                    {plan.period}
                  </span>
                </div>

                <div className="h-[1px] bg-zinc-800"></div>

                {/* Features list */}
                <ul className="space-y-3.5">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="w-4 h-4 text-accent-blue mt-0.5 flex-shrink-0" />
                      <span className="font-sans leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA and guarantees */}
              <div className="pt-8 space-y-4">
                <a
                  href="#final-cta"
                  className={`w-full inline-flex items-center justify-center py-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 cursor-pointer ${
                    plan.popular
                      ? "bg-accent-blue hover:bg-blue-600 text-white shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-98"
                      : "bg-zinc-800 hover:bg-zinc-750 text-zinc-200 hover:text-white border border-zinc-700 hover:border-zinc-650"
                  }`}
                >
                  {plan.cta}
                </a>

                {/* Sub-note */}
                <div className="flex justify-center items-center gap-1.5 text-[10px] text-zinc-500 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Secure 256-bit SSL connection</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
