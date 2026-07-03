/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import TrustedBy from "./components/sections/TrustedBy";
import Features from "./components/sections/Features";
import ProductShowcase from "./components/sections/ProductShowcase";
import Benefits from "./components/sections/Benefits";
import Statistics from "./components/sections/Statistics";
import Testimonials from "./components/sections/Testimonials";
import Pricing from "./components/sections/Pricing";
import FAQ from "./components/sections/FAQ";
import FinalCTA from "./components/sections/FinalCTA";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-zinc-100 overflow-x-hidden selection:bg-accent-blue/30 selection:text-white">
      {/* Premium background mesh lines & overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:36px_36px]"></div>
      
      {/* Background spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] radial-glow opacity-30 pointer-events-none"></div>

      {/* Navigation Bar */}
      <Navbar />

      <main className="relative z-10">
        {/* Hero Section */}
        <Hero />

        {/* Trusted By Row */}
        <TrustedBy />

        {/* Features Card List */}
        <Features />

        {/* Intersecting Product Showcases */}
        <ProductShowcase />

        {/* Measurable Benefits Grid */}
        <Benefits />

        {/* Animated Statistics counters */}
        <Statistics />

        {/* Customer Testimonials reviews */}
        <Testimonials />

        {/* Toggled Plans Pricing */}
        <Pricing />

        {/* FAQ Accordions */}
        <FAQ />

        {/* Concluding trial CTA */}
        <FinalCTA />
      </main>

      {/* Brand Footer sitemap */}
      <Footer />
    </div>
  );
}
