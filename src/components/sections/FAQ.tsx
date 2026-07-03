/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How does NovaAI secure my connected system database credentials?",
      answer: "NovaAI employs standard AES-256 bank-grade envelope encryption for all database connections, API tokens, and webhook secrets. Decryption keys are stored in separate HSM (Hardware Security Module) instances, and data in transit is forced through TLS 1.3 tunnels. Your connected data remains completely secure and is never cached or used for generic model training.",
    },
    {
      question: "What is the setup latency, and is there any connection delay?",
      answer: "No. Nova's Visual Flow Engine runs on an isolated bare-metal container architecture. Simple webhooks or Slack trigger actions are processed in under 4ms on average, meaning automated tasks execute almost instantaneously with near-zero latency overhead.",
    },
    {
      question: "Can I host NovaAI workflow containers on my own private cloud?",
      answer: "Yes! For our Enterprise clients, Nova can be deployed as an isolated, self-contained Kubernetes cluster on your private AWS, GCP, or Azure Virtual Private Cloud (VPC). This guarantees full data residency compliance while giving you full administrative control over CPU scaling.",
    },
    {
      question: "What happens if an external API webhook fails during a flow?",
      answer: "Nova is resilient by default. If a third-party service suffers an outage, the flow is put into a pending queue. Nova automatically runs an exponential backoff retry mechanism (configured up to 5 retries by default) and alerts your team via Slack or OpsNotify if manual intervention is required.",
    },
    {
      question: "Is there a limit to how many users I can add to my shared team workspace?",
      answer: "Our Starter plan is single-user. The Professional plan includes up to 5 seats with full real-time collaboration. The Enterprise plan supports unlimited team members, complete with SSO (Single Sign-On), SAML integrations, and custom Role-Based Access Control (RBAC).",
    },
    {
      question: "Do you offer HIPAA, GDPR, and SOC2 compliance records?",
      answer: "Absolutely. NovaAI is fully compliant with GDPR and HIPAA guidelines. Enterprise tier clients get real-time audit trails showing exactly which credentials, endpoints, or agents triggered database changes. Our annual SOC2 Type II audit reports can be downloaded directly from the compliance tab.",
    },
    {
      question: "Can I cancel my monthly or annual subscription at any time?",
      answer: "Yes, you can cancel or downgrade your subscription at any point from your console settings. If you cancel, your current billing tier remains active until the end of the paid billing cycle, and no further charges will apply.",
    },
    {
      question: "What kind of custom nodes can I build using the API builder?",
      answer: "With the Nova custom node builder, you can write short JavaScript or TypeScript functions to parse custom API payloads, sign JSON Web Tokens, or perform advanced string manipulations. Custom nodes operate in secure sandboxes with standard npm package support.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] radial-glow-subtle pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-blue uppercase">
            Questions & Answers
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-400 font-sans text-sm sm:text-base">
            Can't find the answers you're looking for? Reach out directly to our 24/7 developer assistance desk at support@nova.ai.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl overflow-hidden transition-all duration-350"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer hover:bg-zinc-900/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-accent-blue flex-shrink-0" />
                    <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight leading-relaxed">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-850 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180 border-zinc-700 bg-zinc-900 text-white" : "text-zinc-400"}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-6 sm:px-6 text-zinc-400 font-sans text-xs sm:text-sm leading-relaxed border-t border-zinc-900/80 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
