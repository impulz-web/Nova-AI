/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, Sparkles, Send, Workflow, ArrowRight, Play, CheckCircle2, BarChart3, HelpCircle, Activity } from "lucide-react";

export default function ProductShowcase() {
  // 1. AI Assistant State
  const [assistantPrompt, setAssistantPrompt] = useState("Summarize latest support issues");
  const [assistantResponse, setAssistantResponse] = useState(
    "Based on 142 tickets, the top issues are:\n1. 42% API rate limit errors\n2. 28% Slack authentication drops\n3. 15% Invoice download failures\n\nI can draft a fix for the API limits or run a test on the Slack endpoint. What's next?"
  );
  const [isAnswering, setIsAnswering] = useState(false);

  const handleAssistantAction = (action: string) => {
    setIsAnswering(true);
    setAssistantPrompt(action);
    setTimeout(() => {
      if (action.includes("support")) {
        setAssistantResponse(
          "Based on 142 tickets, the top issues are:\n1. 42% API rate limit errors\n2. 28% Slack authentication drops\n3. 15% Invoice download failures\n\nI can draft a fix for the API limits or run a test on the Slack endpoint. What's next?"
        );
      } else if (action.includes("rate limit")) {
        setAssistantResponse(
          "I've written a rate-limiting middleware using Redis token buckets. I can deploy this to your staging server immediately.\n\nCode preview:\nconst limiter = new RedisTokenBucket({ tokens: 100, interval: '1m' });"
        );
      } else if (action.includes("Slack")) {
        setAssistantResponse(
          "Testing connection... Done!\nStatus: Connected.\nLatency: 12ms.\nAll authorization tokens are healthy. No drops reported in the last 2 hours."
        );
      }
      setIsAnswering(false);
    }, 1000);
  };

  // 2. Workflow Builder State
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [pulseWorkflow, setPulseWorkflow] = useState(false);

  const triggerWorkflowPulse = () => {
    setPulseWorkflow(true);
    setActiveWorkflowStep(1);
    setTimeout(() => setActiveWorkflowStep(2), 1000);
    setTimeout(() => setActiveWorkflowStep(3), 2000);
    setTimeout(() => {
      setActiveWorkflowStep(0);
      setPulseWorkflow(false);
    }, 3200);
  };

  // 3. Smart Analytics State
  const [analyticsMetric, setAnalyticsMetric] = useState("daily");
  const mockMetrics = {
    daily: { tasks: "482,900", speed: "1.2s avg", cpu: "12%", chartHeight: [40, 70, 50, 95, 60, 80, 100] },
    weekly: { tasks: "3,382,000", speed: "1.1s avg", cpu: "14%", chartHeight: [60, 80, 70, 85, 90, 75, 95] },
    monthly: { tasks: "14,921,000", speed: "1.4s avg", cpu: "11%", chartHeight: [50, 60, 80, 75, 85, 95, 100] },
  };

  const currentMetric = mockMetrics[analyticsMetric as keyof typeof mockMetrics];

  return (
    <section id="showcase" className="py-24 sm:py-32 border-t border-zinc-900 bg-zinc-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-semibold tracking-widest text-accent-violet uppercase">
            Core Framework
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Automate tasks. Gain perspective. Take control.
          </h2>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            A comprehensive visual and interactive layout of how the NovaAI platform coordinates with your business stack to solve productivity challenges autonomously.
          </p>
        </div>

        {/* 1. AI Assistant Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
              <Bot className="w-3.5 h-3.5 text-accent-blue" />
              <span className="text-xs font-semibold text-accent-blue font-mono uppercase">Interactive Demo</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              An intelligent assistant that speaks your business.
            </h3>
            <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
              Nova AI Assistant is fine-tuned on task orchestration, file reading, and logic evaluation. Simply prompt it with high-level workflows, and it executes instructions step-by-step securely.
            </p>
            <ul className="space-y-3 text-zinc-300 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-blue flex-shrink-0" />
                <span>Understands multi-system variables & databases.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-blue flex-shrink-0" />
                <span>Writes and tests code snippets safely in a sandbox.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-blue flex-shrink-0" />
                <span>Syncs back directly into your favorite communications stack.</span>
              </li>
            </ul>

            {/* Quick Prompt Selectors */}
            <div className="pt-2 space-y-2">
              <span className="text-xs text-zinc-500 font-mono block">Try some prompts:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleAssistantAction("Summarize latest support issues")}
                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs rounded-lg text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  📊 Support Summary
                </button>
                <button
                  onClick={() => handleAssistantAction("Draft Redis rate limit code")}
                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs rounded-lg text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  ⚡ Redis Rate Limiter
                </button>
                <button
                  onClick={() => handleAssistantAction("Test Slack integration latency")}
                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs rounded-lg text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  💬 Slack Connectivity
                </button>
              </div>
            </div>
          </div>

          {/* Graphic Right */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 radial-glow opacity-30 pointer-events-none"></div>

              {/* Console Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800/80 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-blue"></span>
                  <span className="text-xs font-mono text-zinc-400">nova-assistant-sandbox</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] text-zinc-500 font-mono">Live Session</span>
                </div>
              </div>

              {/* Content box */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 h-[240px] flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4">
                  {/* Prompt */}
                  <div className="flex gap-2">
                    <span className="text-zinc-500 font-mono text-xs select-none">&gt;</span>
                    <p className="text-xs font-mono text-white">{assistantPrompt}</p>
                  </div>
                  {/* Divider */}
                  <div className="h-[1px] bg-zinc-900"></div>
                  {/* Output */}
                  <div className="flex gap-2">
                    <span className="text-accent-blue font-mono text-xs select-none">AI:</span>
                    {isAnswering ? (
                      <div className="flex items-center gap-1.5 py-1">
                        <span className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    ) : (
                      <pre className="text-xs text-zinc-300 font-mono leading-relaxed whitespace-pre-wrap flex-1 overflow-x-auto">
                        {assistantResponse}
                      </pre>
                    )}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <span>Tokens used: 142/4096</span>
                  <span>Execution time: 0.12s</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 2. Workflow Automation Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Graphic Left */}
          <div className="lg:col-span-7 order-last lg:order-first">
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl backdrop-blur-md relative">
              <div className="absolute bottom-0 left-0 w-32 h-32 radial-glow opacity-30 pointer-events-none"></div>

              {/* Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800/80 mb-6">
                <div className="flex items-center gap-1.5">
                  <Workflow className="w-4 h-4 text-accent-violet" />
                  <span className="text-xs font-display font-semibold text-white">Visual Flow Engine</span>
                </div>
                <button
                  onClick={triggerWorkflowPulse}
                  disabled={pulseWorkflow}
                  className="px-2.5 py-1 bg-accent-violet hover:bg-violet-600 disabled:bg-zinc-800 text-white text-[10px] font-mono rounded-md transition-colors cursor-pointer flex items-center gap-1"
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  {pulseWorkflow ? "Running..." : "Trigger Flow"}
                </button>
              </div>

              {/* Visual Node Graph */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 relative py-6">
                
                {/* Node 1: Trigger */}
                <div className={`relative flex flex-col items-center w-full md:w-36 p-3 rounded-xl border text-center transition-all duration-300 z-10 ${
                  activeWorkflowStep === 1
                    ? "bg-accent-violet/10 border-accent-violet shadow-lg shadow-violet-500/10"
                    : "bg-zinc-950 border-zinc-800"
                }`}>
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-2">
                    <span className="text-[10px] font-bold text-accent-violet">SRC</span>
                  </div>
                  <span className="text-[11px] font-bold text-white block">Slack Event</span>
                  <span className="text-[9px] text-zinc-500 font-mono mt-0.5">Customer Message</span>
                </div>

                {/* Connector Line 1 */}
                <div className="hidden md:block flex-1 h-[2px] bg-zinc-800 relative">
                  <div className={`absolute top-0 left-0 h-full bg-accent-violet transition-all duration-1000 ${
                    pulseWorkflow && activeWorkflowStep >= 1 ? "w-full" : "w-0"
                  }`}></div>
                </div>

                {/* Node 2: Logic */}
                <div className={`relative flex flex-col items-center w-full md:w-36 p-3 rounded-xl border text-center transition-all duration-300 z-10 ${
                  activeWorkflowStep === 2
                    ? "bg-accent-violet/10 border-accent-violet shadow-lg shadow-violet-500/10"
                    : "bg-zinc-950 border-zinc-800"
                }`}>
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-2">
                    <span className="text-[10px] font-bold text-blue-400 font-mono">AI</span>
                  </div>
                  <span className="text-[11px] font-bold text-white block">Filter Sentiment</span>
                  <span className="text-[9px] text-zinc-500 font-mono mt-0.5">Determine Urgency</span>
                </div>

                {/* Connector Line 2 */}
                <div className="hidden md:block flex-1 h-[2px] bg-zinc-800 relative">
                  <div className={`absolute top-0 left-0 h-full bg-accent-violet transition-all duration-1000 ${
                    pulseWorkflow && activeWorkflowStep >= 2 ? "w-full" : "w-0"
                  }`}></div>
                </div>

                {/* Node 3: Action */}
                <div className={`relative flex flex-col items-center w-full md:w-36 p-3 rounded-xl border text-center transition-all duration-300 z-10 ${
                  activeWorkflowStep === 3
                    ? "bg-accent-violet/10 border-accent-violet shadow-lg shadow-violet-500/10"
                    : "bg-zinc-950 border-zinc-800"
                }`}>
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-2">
                    <span className="text-[10px] font-bold text-emerald-400">API</span>
                  </div>
                  <span className="text-[11px] font-bold text-white block">Log Urgent Issue</span>
                  <span className="text-[9px] text-zinc-500 font-mono mt-0.5">Jira + OpsNotify</span>
                </div>

              </div>

              {/* Status bar */}
              <div className="mt-4 p-2.5 bg-zinc-950 rounded-lg border border-zinc-850 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${pulseWorkflow ? "bg-amber-500 animate-ping" : "bg-emerald-500"}`}></span>
                  {pulseWorkflow ? `Step ${activeWorkflowStep}/3 active...` : "Status: Awaiting Event Trigger"}
                </span>
                <span>Active flows: 4/12</span>
              </div>
            </div>
          </div>

          {/* Text Right */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20">
              <Workflow className="w-3.5 h-3.5 text-accent-violet" />
              <span className="text-xs font-semibold text-accent-violet font-mono uppercase">Automated Logic</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Create workflow connections that execute instantly.
            </h3>
            <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
              Connect systems, applications, and third-party APIs. Nova's Visual Flow Engine monitors webhooks and processes complex routing parameters, condition forks, and memory mapping safely.
            </p>
            <ul className="space-y-3 text-zinc-300 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-violet flex-shrink-0" />
                <span>Zero-downtime hot-reloading for live flows.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-violet flex-shrink-0" />
                <span>Retry-mechanisms with exponential backoff.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-violet flex-shrink-0" />
                <span>Inspect trigger variables and system states in depth.</span>
              </li>
            </ul>
            <div className="pt-2">
              <button
                onClick={triggerWorkflowPulse}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-violet hover:text-violet-400 transition-colors cursor-pointer"
              >
                Simulate flow execution
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* 3. Smart Analytics Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-400/10 border border-blue-400/20">
              <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-semibold text-blue-400 font-mono uppercase">Predictive Insights</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Real-time analytics to understand platform gains.
            </h3>
            <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
              Understand every task, query, and compliance audit logged. Toggle through view intervals and get clear visibility on CPU load, action yield, and execution latency.
            </p>
            <ul className="space-y-3 text-zinc-300 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Granular time-series charts with multi-variable metrics.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Instant CSV or JSON log exports for auditing.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Integrate with Datadog, Prometheus, or direct webhooks.</span>
              </li>
            </ul>

            {/* Time toggle options */}
            <div className="pt-2 space-y-2">
              <span className="text-xs text-zinc-500 font-mono block">Select view period:</span>
              <div className="inline-flex bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                {["daily", "weekly", "monthly"].map((period) => (
                  <button
                    key={period}
                    onClick={() => setAnalyticsMetric(period)}
                    className={`px-3 py-1 text-xs rounded-md font-mono capitalize transition-all cursor-pointer ${
                      analyticsMetric === period
                        ? "bg-accent-blue text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Graphic Right */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 radial-glow opacity-25 pointer-events-none"></div>

              {/* Console Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800/80 mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-semibold text-white font-display">System Health Dashboard</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono capitalize">Interval: {analyticsMetric}</span>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                  <span className="text-[9px] text-zinc-500 font-mono block">YIELD TASKS</span>
                  <span className="text-sm font-bold text-white font-display">{currentMetric.tasks}</span>
                </div>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                  <span className="text-[9px] text-zinc-500 font-mono block">LATENCY SPEED</span>
                  <span className="text-sm font-bold text-emerald-400 font-display">{currentMetric.speed}</span>
                </div>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                  <span className="text-[9px] text-zinc-500 font-mono block">CPU ENGINE</span>
                  <span className="text-sm font-bold text-white font-display">{currentMetric.cpu}</span>
                </div>
              </div>

              {/* CSS Bar Chart Drawing */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 h-44 flex items-end justify-between gap-2 sm:gap-4 pt-10">
                {currentMetric.chartHeight.map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                    <div className="relative w-full rounded-t bg-gradient-to-t from-accent-blue/80 to-blue-400 transition-all duration-700" style={{ height: `${height}%` }}>
                      {/* Tooltip on hover */}
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-800 text-[9px] text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-mono z-10">
                        {height * 4820} flows
                      </div>
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono">D{i+1}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
