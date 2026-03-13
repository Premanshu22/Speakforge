"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Is the demo class really free?",
    a: "Yes, absolutely! We believe you should experience our unique real-conversation method before deciding if it's the right fit for you. There are no sneaky hidden fees and no credit card is required to book.",
  },
  {
    q: "I get very nervous speaking English. Will this work for me?",
    a: "This platform is specifically built for people who feel nervous. Our trainers are certified in building psychological safety so you feel comfortable making mistakes. Overcoming the fear of speaking is the entire goal of our first 30 days.",
  },
  {
    q: "Do I need to be at an advanced level to start?",
    a: "Not at all. We cater to all levels from pre-intermediate to advanced. During your free demo class, the trainer will assess your level and customize the practice to be challenging but completely manageable for you.",
  },
  {
    q: "How many classes do I need to see results?",
    a: "Most of our students notice a dramatic increase in confidence within the first 4 weeks (12-15 sessions). Fluency improvements become highly noticeable around the 90-day mark with consistent practice.",
  },
  {
    q: "Can I learn on my phone, or do I need a computer?",
    a: "You can learn on any device! Our platform works flawlessly on mobile browsers and tablets, allowing you to practice real conversations anytime, anywhere.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-br from-primary-100/50 to-accent-100/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Got Questions? <span className="gradient-text">We've Got Answers</span>
          </motion.h2>
          <p className="text-lg text-slate-600">Everything you need to know about the product and billing.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-white rounded-2xl border transition-all duration-300 ${isOpen ? "border-primary-200 shadow-lg shadow-primary-500/5" : "border-slate-200 hover:border-slate-300 shadow-sm"}`}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={`text-lg font-bold pr-8 transition-colors ${isOpen ? "text-primary-600" : "text-slate-800"}`}>
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-primary-100 text-primary-600" : "bg-slate-100 text-slate-400"}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-slate-600 leading-relaxed text-lg border-t border-slate-50 mt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
