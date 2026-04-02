"use client";

import { motion } from "framer-motion";

const competitors = [
  {
    name: "Competitor X",
    logo: "CX",
    color: "bg-blue-500",
    changes: [
      "Raised Pro plan pricing from $29 to $39/mo",
      "Added AI assistant feature to product page",
      "Posted 3 new engineering roles — likely building mobile app",
    ],
    impact: "High",
    impactColor: "text-warm-amber",
  },
  {
    name: "Competitor Y",
    logo: "CY",
    color: "bg-purple-500",
    changes: [
      "Launched new enterprise tier at $199/mo",
      "Updated homepage hero to emphasize security features",
      "Hired VP of Sales from major competitor",
    ],
    impact: "High",
    impactColor: "text-warm-amber",
  },
  {
    name: "Competitor Z",
    logo: "CZ",
    color: "bg-green-500",
    changes: [
      "Minor copy updates on pricing page",
      "Published blog post on industry trends",
    ],
    impact: "Low",
    impactColor: "text-dim-text",
  },
];

export default function SampleBrief() {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-section font-bold mb-4">
            See what you'll receive
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            A real SpyBrief digest. Delivered every Monday. Designed to be read in under 5 minutes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-12 shadow-glass"
        >
          {/* Email header */}
          <div className="border-b border-white/10 pb-6 mb-8">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-electric-blue/20 border border-electric-blue/30 flex items-center justify-center">
                  <svg className="w-6 h-6 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold">SpyBrief</div>
                  <div className="text-sm text-muted-text">intelligence@spybrief.com</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-dim-text">Monday, 8:00 AM</div>
              </div>
            </div>
            <h3 className="font-heading text-xl font-semibold mt-4">
              Week of March 24, 2026
            </h3>
          </div>

          {/* Competitor entries */}
          <div className="space-y-8">
            {competitors.map((competitor, index) => (
              <motion.div
                key={competitor.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                className="border-l-2 border-electric-blue/30 pl-6 hover:border-electric-blue/60 transition-colors duration-300"
              >
                {/* Competitor header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${competitor.color} flex items-center justify-center text-white font-bold text-sm`}>
                      {competitor.logo}
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-lg">{competitor.name}</div>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${competitor.impactColor} bg-white/5 border border-white/10`}>
                    {competitor.impact} Impact
                  </div>
                </div>

                {/* Changes */}
                <div className="space-y-3">
                  <div className="font-medium text-sm text-muted-text uppercase tracking-wide">What Changed</div>
                  <ul className="space-y-2">
                    {competitor.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-3 text-foreground">
                        <span className="text-electric-blue mt-1">•</span>
                        <span className="leading-relaxed">{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-10 pt-8 border-t border-white/10"
          >
            <div className="bg-electric-blue/5 border border-electric-blue/20 rounded-lg p-6">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-electric-blue flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <div>
                  <div className="font-heading font-semibold text-lg mb-2">Bottom Line</div>
                  <p className="text-muted-text leading-relaxed">
                    Competitor X's price increase creates an opportunity to position on value. 
                    Competitor Y's hiring pattern suggests a mobile launch in Q3. 
                    Monitor Competitor X's customer response over the next 2 weeks.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
