"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How is this different from setting up Google Alerts?",
    answer: "Google Alerts only catches mentions of your competitors in news articles and blog posts. SpyBrief monitors their actual website, pricing pages, product pages, job boards, and ad campaigns — the changes that actually signal strategic moves. And instead of a raw feed of links, you get an AI-synthesised brief that tells you what changed and why it matters.",
  },
  {
    question: "What kind of companies use SpyBrief?",
    answer: "SpyBrief is used by B2B SaaS companies, e-commerce brands, and professional services firms with 5–500 employees. Our sweet spot is marketing and sales teams at growth-stage companies who compete in crowded markets and need to stay sharp without hiring a dedicated competitive intelligence analyst.",
  },
  {
    question: "How do you detect changes?",
    answer: "We crawl your competitors' websites, pricing pages, product pages, and job boards on a daily basis. For social and ad activity, we monitor public data sources. Our AI then compares each crawl against the previous version, identifies meaningful changes (filtering out noise like date stamps and minor formatting), and synthesises them into your weekly brief.",
  },
  {
    question: "Can I get alerts more often than weekly?",
    answer: "Yes. Pro and Team plan subscribers receive real-time alerts for significant changes — like a pricing update or a major new feature launch. These are sent immediately via email and Slack. The weekly brief remains the primary digest, but you'll never miss a major move.",
  },
  {
    question: "Is my competitor list confidential?",
    answer: "Absolutely. Your competitor list is private to your account and is never shared with other users or third parties. We take competitive intelligence seriously — we understand the sensitivity of this information. Your data is encrypted at rest and in transit.",
  },
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-border-subtle last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="font-heading text-lg font-medium group-hover:text-electric-blue transition-colors duration-200">
          {question}
        </span>
        <span className={`ml-4 flex-shrink-0 w-6 h-6 text-muted-text transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted-text leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="py-32 px-6 relative bg-surface/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-section font-bold mb-4">
            Common questions
          </h2>
          <p className="text-lg text-muted-text">
            Everything you need to know about SpyBrief
          </p>
        </motion.div>

        <div className="glass-card rounded-2xl p-8 md:p-12">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
