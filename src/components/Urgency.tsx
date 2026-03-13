"use client";

import { motion } from "framer-motion";
import { Timer, Calendar, CheckCircle } from "lucide-react";

export default function Urgency() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-10 lg:p-16 text-center text-white shadow-2xl overflow-hidden relative"
        >
          {/* Decorative shapes */}
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary-600/30 rounded-full blur-[80px]" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-accent-600/30 rounded-full blur-[100px]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
              Limited Demo Slots Available This Week
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light">
              We exclusively use live, certified trainers, meaning our capacity is strictly limited. Reserve your spot before they're gone.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
              <div className="flex items-center gap-3 bg-white/10 px-6 py-4 rounded-2xl backdrop-blur-md border border-white/5">
                <Timer className="w-8 h-8 text-primary-400" />
                <div className="text-left bg-gradient-to-r from-primary-400 to-accent-400 text-transparent bg-clip-text font-bold text-3xl tabular-nums tracking-tighter">
                  12 : 45 : 30
                </div>
              </div>
              
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2 text-slate-300 mb-1">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium">Spots replenishing Mondays</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium">No obligation to buy</span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full font-bold text-xl shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)] transition-all"
            >
              Secure My Free Demo Class
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
