"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Add your competitors",
    description: "Paste up to 5 competitor URLs. SpyBrief starts monitoring immediately.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "We watch everything",
    description: "Website changes, pricing updates, new features, job postings, ad campaigns, social activity. 24/7.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Get your weekly brief",
    description: "Every Monday morning, a concise intelligence report lands in your inbox. AI-analysed, prioritised, actionable.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-section font-bold mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            Three steps to competitive intelligence that actually gets used
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting lines - desktop only */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Step card */}
              <div className="glass-card rounded-xl p-8 hover:shadow-card-hover transition-all duration-300 hover:scale-[1.02] group h-full">
                {/* Icon circle */}
                <div className="w-16 h-16 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mb-6 text-electric-blue group-hover:bg-electric-blue/20 transition-colors duration-300 relative z-10">
                  {step.icon}
                </div>
                
                {/* Step number */}
                <div className="text-6xl font-heading font-bold text-white/5 absolute top-4 right-4">
                  {step.number}
                </div>
                
                {/* Content */}
                <h3 className="font-heading text-2xl font-bold mb-3 relative z-10">
                  {step.title}
                </h3>
                <p className="text-muted-text leading-relaxed relative z-10">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
