"use client";

import { motion } from "framer-motion";
import { XCircle, CheckCircle2, ArrowRight } from "lucide-react";

const beforeList = [
  "Translating constantly in your head",
  "Feeling nervous before every meeting",
  "Apologizing for your English",
  "Using simple vocabulary to avoid mistakes",
  "Missing the point in fast conversations",
];

const afterList = [
  "Thinking naturally in English",
  "Speaking up confidently in groups",
  "Owning your unique voice",
  "Using professional vocabulary with ease",
  "Following native speakers effortlessly",
];

export default function Transformation() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            The <span className="gradient-text">Transformation</span>
          </motion.h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stop letting your English level dictate your success. See what happens when you finally break the communication barrier.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[450px] bg-white rounded-3xl p-8 lg:p-10 shadow-lg border border-red-100"
          >
            <h3 className="text-2xl font-bold text-rose-500 mb-6 pb-4 border-b border-slate-100">Before SpeakForge</h3>
            <ul className="space-y-4">
              {beforeList.map((item, i) => (
                <li key={i} className="flex flex-row items-start gap-4">
                  <XCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-lg leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Arrow */}
          <div className="hidden lg:flex w-16 h-16 rounded-full bg-gradient-to-r from-primary-100 to-accent-100 items-center justify-center text-accent-600 shadow-inner z-10">
            <ArrowRight className="w-8 h-8" />
          </div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[450px] bg-gradient-to-br from-primary-600 to-accent-600 rounded-3xl p-8 lg:p-10 shadow-2xl text-white border border-white/10 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[40px] -mr-10 -mt-10"></div>
            <h3 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-white/20 relative z-10">After 90 Days</h3>
            <ul className="space-y-4 relative z-10">
              {afterList.map((item, i) => (
                <li key={i} className="flex flex-row items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0 mt-0.5" />
                  <span className="text-white text-lg font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
