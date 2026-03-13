"use client";

import { motion } from "framer-motion";
import { UserCheck, Mic, RefreshCw, Flame, Target } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Assess your level",
    desc: "We analyze your current conversational skills.",
    icon: <UserCheck className="w-6 h-6 text-primary-500" />,
  },
  {
    num: "02",
    title: "Daily speaking practice",
    desc: "Engage in relevant, real-world topics.",
    icon: <Mic className="w-6 h-6 text-accent-500" />,
  },
  {
    num: "03",
    title: "Expert feedback",
    desc: "Immediate, constructive corrections on the spot.",
    icon: <RefreshCw className="w-6 h-6 text-blue-500" />,
  },
  {
    num: "04",
    title: "Build confidence",
    desc: "Overcome fear and start speaking naturally.",
    icon: <Flame className="w-6 h-6 text-orange-500" />,
  },
  {
    num: "05",
    title: "Speak fluently",
    desc: "Communicate accurately without hesitation.",
    icon: <Target className="w-6 h-6 text-emerald-500" />,
  },
];

export default function Method() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-900/40 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-900/40 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Proven</span> Learning Method
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-300"
          >
            We've stripped away the boring grammar drills and focused on what actually works: active speaking and immediate feedback.
          </motion.p>
        </div>

        {/* Steps container */}
        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary-500/20 via-accent-500/50 to-emerald-500/20 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-slate-900 flex items-center justify-center mb-6 shadow-xl relative group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent"></div>
                  {step.icon}
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                    {step.num}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-slate-100">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed px-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
