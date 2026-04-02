"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function FinalCTA() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      router.push(`/onboarding?email=${encodeURIComponent(email)}`);
    }
  };

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-blue-glow opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-electric-blue/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="font-heading text-section font-bold leading-tight">
            Your competitors already know what you're doing.{" "}
            <span className="gradient-text">Return the favour.</span>
          </h2>
          
          <p className="text-xl text-muted-text max-w-2xl mx-auto">
            Join hundreds of marketing and sales teams who start every Monday with a clear picture of the competitive landscape.
          </p>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-md mx-auto"
          >
            <div className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="flex-1 px-4 py-4 bg-surface border border-border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent text-foreground placeholder:text-dim-text text-lg"
                required
              />
              <button
                type="submit"
                className="px-6 py-4 bg-electric-blue hover:bg-blue-500 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-blue-glow hover:scale-105 text-lg whitespace-nowrap"
              >
                Start Free Trial
              </button>
            </div>
            <p className="text-sm text-dim-text mt-3">
              14-day free trial. No credit card required.
            </p>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-8 pt-4"
          >
            <div className="flex items-center gap-2 text-sm text-muted-text">
              <svg className="w-4 h-4 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              No credit card required
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-text">
              <svg className="w-4 h-4 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Cancel anytime
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-text">
              <svg className="w-4 h-4 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Setup in 2 minutes
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
