"use client";

import { motion } from "framer-motion";

const tiers = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "Perfect for solo founders and small teams",
    features: [
      "Track 3 competitors",
      "Weekly email brief",
      "1 user",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    description: "For growing teams that need real-time alerts",
    features: [
      "Track 5 competitors",
      "Weekly + real-time alerts",
      "3 users",
      "Slack integration",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Team",
    price: "$99",
    period: "/mo",
    description: "For teams that need advanced intelligence",
    features: [
      "Track 10 competitors",
      "Everything in Pro",
      "10 users",
      "Custom monitoring rules",
      "API access",
      "Quarterly trend reports",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
];

export default function Pricing() {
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
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            14-day free trial. No credit card required. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02] ${
                tier.highlighted
                  ? "glass-card border-2 border-electric-blue shadow-blue-glow"
                  : "glass-card hover:shadow-card-hover"
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 bg-electric-blue text-white text-sm font-semibold rounded-full">
                    {tier.badge}
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-heading text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-text mb-6">{tier.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-heading text-5xl font-bold">{tier.price}</span>
                  <span className="text-muted-text">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                  tier.highlighted
                    ? "bg-electric-blue hover:bg-blue-500 text-white hover:shadow-blue-glow"
                    : "border border-border-subtle hover:border-electric-blue/50 text-foreground hover:bg-white/5"
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 text-muted-text"
        >
          <p>All plans include a 14-day free trial. No credit card required.</p>
        </motion.div>
      </div>
    </section>
  );
}
