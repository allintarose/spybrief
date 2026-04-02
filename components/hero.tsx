"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Hero() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      router.push(`/onboarding?email=${encodeURIComponent(email)}`);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32 px-6">
      {/* Background gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-hero-gradient opacity-60 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-8"
        >
          {/* Headline */}
          <h1 className="font-heading text-hero font-bold leading-[1.1] tracking-tight">
            Know what your competitors did this week.{" "}
            <span className="gradient-text">Every week.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-text max-w-3xl mx-auto leading-relaxed">
            SpyBrief monitors your competitors and delivers a plain-English intelligence brief to your inbox. 
            No dashboards to check. No data to analyse. Just the moves that matter.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button 
              onClick={() => document.getElementById('email-input')?.focus()}
              className="px-8 py-4 bg-electric-blue hover:bg-blue-500 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-blue-glow hover:scale-105 text-lg"
            >
              Start Free Trial
            </button>
            <button className="px-8 py-4 border border-border-subtle hover:border-electric-blue/50 text-foreground font-semibold rounded-lg transition-all duration-200 hover:bg-white/5 text-lg">
              See a Sample Brief
            </button>
          </div>
          
          {/* Email input form */}
          <motion.form 
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="max-w-md mx-auto pt-8"
          >
            <div className="flex gap-2">
              <input
                id="email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="competitor-url.com"
                className="flex-1 px-4 py-3 bg-surface border border-border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent text-foreground placeholder:text-dim-text"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-electric-blue hover:bg-blue-500 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-blue-glow"
              >
                Start
              </button>
            </div>
          </motion.form>
          
          {/* Email mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="pt-16"
          >
            <div className="max-w-3xl mx-auto glass-card rounded-xl p-8 shadow-glass">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-muted-text">From: SpyBrief Intelligence</div>
                  <div className="font-semibold">Your Weekly Competitor Brief — March 24, 2026</div>
                </div>
              </div>
              
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-warm-amber mt-2 animate-pulse-slow" />
                  <div>
                    <div className="font-medium text-foreground">Competitor A raised pricing 34%</div>
                    <div className="text-sm text-muted-text">Pro plan: $29 → $39/mo. Opportunity to position on value.</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-electric-blue mt-2 animate-pulse-slow" style={{ animationDelay: '1s' }} />
                  <div>
                    <div className="font-medium text-foreground">Competitor B launched AI assistant feature</div>
                    <div className="text-sm text-muted-text">New product page section. Posted 3 ML engineer roles.</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-dim-text mt-2" />
                  <div>
                    <div className="font-medium text-foreground">Competitor C updated homepage messaging</div>
                    <div className="text-sm text-muted-text">Shifted focus from "automation" to "intelligence".</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="text-sm text-dim-text">
                  <span className="text-foreground font-medium">Bottom Line:</span> Competitor A's price increase creates positioning opportunity. 
                  Competitor B's AI push suggests Q2 feature launch.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
