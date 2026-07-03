/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Sparkles, ArrowRight, Play, Check, Send, TrendingUp, BarChart3, Bot, ClipboardList } from "lucide-react";
import { motion } from "motion/react";

interface ChatMessage {
  sender: "user" | "ai";
  text: string;
}

export default function Hero() {
  // AI Chat Simulation State
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { sender: "ai", text: "Hello! I can help you automate workflows. What would you like to build today?" },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Task list completion updates productivity gauge
  const [tasks, setTasks] = useState([
    { id: 1, text: "Automate calendar synchronization", completed: true },
    { id: 2, text: "Ingest Slack knowledge base", completed: false },
    { id: 3, text: "Generate weekly marketing report", completed: true },
    { id: 4, text: "Deploy smart routing API", completed: false },
  ]);

  const activeTaskCount = tasks.filter((t) => t.completed).length;
  const productivityPercentage = Math.round((activeTaskCount / tasks.length) * 100);

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleSendChat = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatHistory((prev) => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setIsTyping(true);

    // Simulate AI Response
    setTimeout(() => {
      let responseText = "Understood. Creating an automated flow for that request right away.";
      if (userMsg.toLowerCase().includes("report")) {
        responseText = "I've compiled the weekly report draft. It's ready in your analytics tab.";
      } else if (userMsg.toLowerCase().includes("slack") || userMsg.toLowerCase().includes("sync")) {
        responseText = "Integrating now. I will notify the team once the sync is fully authenticated.";
      } else if (userMsg.toLowerCase().includes("help")) {
        responseText = "I can automate tasks, write reports, monitor servers, and run system health checks!";
      }

      setChatHistory((prev) => [...prev, { sender: "ai", text: responseText }]);
      setIsTyping(false);
    }, 1200);
  };

  const selectSuggestedPrompt = (prompt: string) => {
    setChatInput(prompt);
  };

  return (
    <section className="relative min-h-screen pt-32 pb-24 overflow-hidden flex items-center">
      {/* Dynamic ambient glowing backgrounds */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full radial-glow opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] rounded-full radial-glow opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline and Actions */}
          <div className="lg:col-span-5 text-left space-y-8">
            {/* Elegant Pill Tag */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-blue animate-pulse" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">
                Introducing NovaAI v2.0
              </span>
            </motion.div>

            {/* Typography Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight"
              >
                AI that helps your business work <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-blue-400 to-accent-violet">smarter.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-zinc-400 font-sans leading-relaxed max-w-lg"
              >
                Automate your workflows, sync business communication networks, and derive deep analytics in real-time. Experience the leading productivity platform built for teams.
              </motion.p>
            </div>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-medium bg-accent-blue hover:bg-blue-600 transition-all duration-200 shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-98 group cursor-pointer"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#showcase"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-zinc-300 hover:text-white font-medium bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 transition-all duration-200 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-zinc-400" />
                Watch Demo
              </a>
            </motion.div>

            {/* Small Trust Snippet */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4 flex items-center gap-6"
            >
              <div className="flex -space-x-2.5">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64&q=80",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    referrerPolicy="no-referrer"
                    alt="User avatar"
                    className="w-8 h-8 rounded-full border-2 border-bg-dark object-cover"
                  />
                ))}
              </div>
              <div className="text-xs text-zinc-500 font-sans">
                Trusted by over <strong className="text-zinc-300">50,000+</strong> builders and teams worldwide.
              </div>
            </motion.div>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full rounded-2xl bg-zinc-900/60 border border-zinc-800 p-4 sm:p-5 shadow-2xl backdrop-blur-xl"
            >
              {/* Header Elements */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  <span className="text-xs text-zinc-500 font-mono ml-2">nova_workspace_console v2.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-500 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full font-mono font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    Operational
                  </span>
                </div>
              </div>

              {/* Grid content inside the mockup */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* AI Chat Module (col-span-7) */}
                <div className="md:col-span-7 flex flex-col h-[320px] bg-zinc-950/80 rounded-xl border border-zinc-800/80 overflow-hidden">
                  <div className="px-3.5 py-2 bg-zinc-900 border-b border-zinc-800/60 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-accent-blue" />
                      <span className="text-xs font-semibold text-white font-display">Nova AI Assistant</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono">Agent ID: N-254</span>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-3 overflow-y-auto space-y-3 scrollbar-thin text-xs">
                    {chatHistory.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col max-w-[85%] ${
                          msg.sender === "user" ? "ml-auto items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`p-2.5 rounded-xl ${
                            msg.sender === "user"
                              ? "bg-accent-blue text-white rounded-tr-none"
                              : "bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-tl-none"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex items-center gap-1 bg-zinc-900 text-zinc-400 p-2.5 rounded-xl rounded-tl-none max-w-[50%] border border-zinc-800">
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    )}
                  </div>

                  {/* Predefined prompt pills */}
                  <div className="p-2 border-t border-zinc-800/60 bg-zinc-950 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
                    <button
                      onClick={() => selectSuggestedPrompt("Generate weekly report")}
                      className="text-[10px] text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2 py-1 rounded-full cursor-pointer transition-colors"
                    >
                      📊 Weekly report
                    </button>
                    <button
                      onClick={() => selectSuggestedPrompt("Integrate Slack database")}
                      className="text-[10px] text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2 py-1 rounded-full cursor-pointer transition-colors"
                    >
                      💬 Slack sync
                    </button>
                    <button
                      onClick={() => selectSuggestedPrompt("How to automate workflows?")}
                      className="text-[10px] text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2 py-1 rounded-full cursor-pointer transition-colors"
                    >
                      ⚡ Automate
                    </button>
                  </div>

                  {/* Input Form */}
                  <form onSubmit={handleSendChat} className="p-2 bg-zinc-900/60 border-t border-zinc-800/80 flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type a workflow trigger..."
                      className="flex-1 bg-zinc-950 text-xs text-white border border-zinc-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-accent-blue"
                    />
                    <button
                      type="submit"
                      className="p-1.5 bg-accent-blue hover:bg-blue-600 rounded-lg text-white transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>

                {/* Task Checklist Widget (col-span-5) */}
                <div className="md:col-span-5 flex flex-col h-[320px] justify-between">
                  {/* Task List Card */}
                  <div className="bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3.5 space-y-3.5 flex-1">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-accent-violet" />
                      <span className="text-xs font-semibold text-white font-display">Active Flow Logic</span>
                    </div>

                    <div className="space-y-2">
                      {tasks.map((task) => (
                        <div
                          key={task.id}
                          onClick={() => toggleTask(task.id)}
                          className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer transition-all ${
                            task.completed
                              ? "bg-zinc-900/40 border-zinc-800/30 text-zinc-500"
                              : "bg-zinc-900 border-zinc-800 text-zinc-200 hover:border-zinc-700"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                              task.completed
                                ? "bg-accent-violet border-accent-violet text-white"
                                : "border-zinc-700 hover:border-zinc-500"
                            }`}
                          >
                            {task.completed && <Check className="w-3 h-3" />}
                          </div>
                          <span className={`text-[11px] select-none ${task.completed ? "line-through text-zinc-500" : ""}`}>
                            {task.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Productivity Percentage Circle Badge (stuck underneath task list) */}
                  <div className="bg-gradient-to-r from-accent-blue/10 to-accent-violet/10 border border-zinc-800/80 rounded-xl p-3.5 mt-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Current Yield</div>
                      <div className="text-lg font-bold text-white font-display">Task Optimization</div>
                    </div>
                    <div className="relative flex items-center justify-center">
                      {/* SVG Gauge */}
                      <svg className="w-12 h-12 transform -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          className="text-zinc-800"
                          strokeWidth="3.5"
                          fill="transparent"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          className="text-accent-violet"
                          strokeWidth="3.5"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 20}
                          strokeDashoffset={2 * Math.PI * 20 * (1 - productivityPercentage / 100)}
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold text-white font-mono">
                        {productivityPercentage}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Horizontal Live Stats Widget (full 12 cols below) */}
                <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-3 gap-3 pt-1">
                  
                  {/* Analytic 1 */}
                  <div className="bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-400 font-mono block">AUTOMATED ACTIONS</span>
                      <span className="text-sm font-bold text-white font-display">12,482,920</span>
                    </div>
                    <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-accent-blue" />
                    </div>
                  </div>

                  {/* Analytic 2 */}
                  <div className="bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-400 font-mono block">CPU UTILIZATION</span>
                      <span className="text-sm font-bold text-white font-display">14.2% (Eco Mode)</span>
                    </div>
                    <div className="p-2 bg-violet-500/10 border border-violet-500/20 rounded-lg">
                      <BarChart3 className="w-4 h-4 text-accent-violet" />
                    </div>
                  </div>

                  {/* Analytic 3 */}
                  <div className="hidden md:flex bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3 items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-400 font-mono block">SYNC LATENCY</span>
                      <span className="text-sm font-bold text-emerald-400 font-display">4ms avg</span>
                    </div>
                    <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
