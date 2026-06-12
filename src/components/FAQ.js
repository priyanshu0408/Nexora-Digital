"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Why is Fabulous Media different?",
    answer: "Unlike traditional agencies that report vanity metrics (such as impressions and clicks), Fabulous Media is a digital growth intelligence company. We align directly with your bottom-line revenue goals, integrating AI execution with conversion copywriting to scale your sales pipeline."
  },
  {
    question: "How do you measure ROI?",
    answer: "We establish direct connections with your CRM and sales dashboards (such as Salesforce, HubSpot, or custom lead databases). This allows us to track leads from the initial search click down to final conversion, measuring the exact cost-per-lead (CPL) and revenue influenced."
  },
  {
    question: "What industries do you work with?",
    answer: "We serve scaling startups and established institutions across diverse domains including healthcare systems, luxury hospitality resorts, aviation academies, luxury event organizers, real estate groups, and B2B SaaS corporations."
  },
  {
    question: "Do you offer custom packages?",
    answer: "Yes, every growth blueprint we assemble is customized. We initiate work with a Free Growth Audit of your current traffic and conversion funnels, mapping our capabilities directly to your marketing pipeline requirements."
  },
  {
    question: "How quickly can results be expected?",
    answer: "For search engine optimization (SEO), meaningful growth in domain authority and organic rankings requires 3 to 6 months. However, for paid acquisition (PPC) and lead gen automation pipelines, conversion signals are visible within the first 7 to 14 days."
  },
  {
    question: "Can you handle international campaigns?",
    answer: "Absolutely. We manage and optimize high-budget digital campaigns spanning multiple global territories including India, the United Arab Emirates (UAE), the United States (USA), the United Kingdom (UK), and Canada."
  }
];

function FAQItem({ faq, idx }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? "open" : ""}`}>
      <button 
        className="faq-question-btn" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="faq-question">{faq.question}</span>
        <div className="icon-wrapper">
          {isOpen ? (
            <Minus className="faq-toggle-icon" />
          ) : (
            <Plus className="faq-toggle-icon" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 }
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="faq-answer-wrapper">
              <p className="faq-answer">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="faq-section">
      <div className="container">
        
        <div className="faq-header">
          <span className="faq-tag">QUESTIONS</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} faq={faq} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
