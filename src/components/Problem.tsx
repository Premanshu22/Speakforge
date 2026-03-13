"use client";

import { motion } from "framer-motion";
import { Brain, MessageSquareOff, Briefcase, Frown } from "lucide-react";

const problems = [
  {
    icon: <Brain className="w-8 h-8 text-primary-500" />,
    title: "Mind Goes Blank",
    desc: "You know the words, but they disappear when it's time to speak.",
  },
  {
    icon: <Frown className="w-8 h-8 text-rose-500" />,
    title: "Fear of Mistakes",
    desc: "Worrying about grammar stops you from expressing yourself fully.",
  },
  {
    icon: <Briefcase className="w-8 h-8 text-accent-500" />,
    title: "Missed Opportunities",
    desc: "Passing on promotions or interviews because of English skills.",
  },
  {
    icon: <MessageSquareOff className="w-8 h-8 text-orange-500" />,
    title: "Lack of Confidence",
    desc: "Feeling shy and hesitant in group conversations or meetings.",
  },
];

export default function Problem() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Do You Feel <span className="gradient-text">Stuck</span> When Speaking English?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            It's not about learning more vocabulary. It's about breaking the mental barrier. 
            See if any of these sound familiar.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
