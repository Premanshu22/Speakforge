"use client";

import { motion } from "framer-motion";
import { Video, ClipboardCheck, MessageCircle, Zap, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Video className="w-6 h-6 text-white" />,
    color: "bg-blue-500 shadow-blue-500/40",
    title: "Live 1-on-1 Trainer Session",
    desc: "A dedicated expert focused entirely on your progress.",
  },
  {
    icon: <ClipboardCheck className="w-6 h-6 text-white" />,
    color: "bg-primary-500 shadow-primary-500/40",
    title: "English Level Assessment",
    desc: "Discover exactly where you stand and what to improve.",
  },
  {
    icon: <MessageCircle className="w-6 h-6 text-white" />,
    color: "bg-accent-500 shadow-accent-500/40",
    title: "Real Conversation Practice",
    desc: "Speak about real-life topics, not text-book theories.",
  },
  {
    icon: <Zap className="w-6 h-6 text-white" />,
    color: "bg-orange-500 shadow-orange-500/40",
    title: "Instant Feedback",
    desc: "Correct mistakes on the spot and sound more natural.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
    color: "bg-teal-500 shadow-teal-500/40",
    title: "Judgment-Free Environment",
    desc: "A safe space to make mistakes and grow confidently.",
  },
];

export default function DemoClass() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-200/40 rounded-full blur-[100px] -translate-y-1/2 -ml-48"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Side */}
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
            >
              What Happens In Your <br/>
              <span className="gradient-text">Free Demo Class</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 mb-10"
            >
              Experience our unique teaching method firsthand with zero obligations. You'll actually speak English for the majority of the session.
            </motion.p>
            
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
            >
              <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-primary-600 transition-colors shadow-xl shadow-slate-900/20">
                Book My Free Demo Now
              </button>
            </motion.div>
          </div>

          {/* Cards Side */}
          <div className="flex-1 w-full">
            <div className="flex flex-col gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.02, translateX: 10 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6 cursor-pointer"
                >
                  <div className={`w-14 h-14 shrink-0 rounded-xl ${feature.color} shadow-lg flex items-center justify-center`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">{feature.title}</h4>
                    <p className="text-slate-600 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
