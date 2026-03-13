"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Video, Globe2, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative w-full py-32 flex items-center justify-center overflow-hidden bg-white">
      {/* Background gradients */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[600px] bg-gradient-to-r from-primary-50 to-accent-50 rounded-full blur-3xl opacity-70"></div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-[20%] w-[500px] h-[500px] bg-gradient-to-b from-primary-400/20 to-transparent rounded-full blur-[80px] -translate-y-1/2 -z-10"
        ></motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 right-[20%] w-[500px] h-[500px] bg-gradient-to-t from-accent-400/20 to-transparent rounded-full blur-[80px] -translate-y-1/2 -z-10"
        ></motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 text-sm font-semibold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Spots available for this week
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-slate-900 tracking-tight">
            Your English Speaking <br className="hidden md:block"/>
            Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">Starts Today</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Stop waiting until your English is "perfect" to speak. Build your confidence right now. No risk. No payment required.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-16">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(168, 85, 247, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-full font-bold text-xl flex items-center justify-center gap-3 shadow-2xl hover:bg-slate-800 transition-all"
            >
              Start My Free Demo Class
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-10 border-t border-slate-200/60">
            <div className="flex flex-col items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="font-semibold">10,000+ Students</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-2xl bg-accent-50 text-accent-600 flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
              <span className="font-semibold">1-on-1 Live Sessions</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Globe2 className="w-6 h-6" />
              </div>
              <span className="font-semibold">Learn From Anywhere</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
