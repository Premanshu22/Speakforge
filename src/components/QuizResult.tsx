"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Gift, ShieldCheck, Star } from "lucide-react";

export default function QuizResult() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawScore = searchParams.get("score");
  const parsedScore = rawScore ? parseInt(rawScore, 10) : 0;
  
  // Ensure score is between 0 and 5
  const score = Math.max(0, Math.min(5, isNaN(parsedScore) ? 0 : parsedScore));
  const maxScore = 5;

  const getRating = (score: number) => {
    switch (score) {
      case 5: return { label: "Excellent", color: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-200" };
      case 4: return { label: "Very Good", color: "text-blue-500", bg: "bg-blue-50", border: "border-blue-200" };
      case 3: return { label: "Good", color: "text-primary-500", bg: "bg-primary-50", border: "border-primary-200" };
      case 2: return { label: "Needs Practice", color: "text-orange-500", bg: "bg-orange-50", border: "border-orange-200" };
      case 1:
      case 0:
      default: return { label: "Beginner", color: "text-rose-500", bg: "bg-rose-50", border: "border-rose-200" };
    }
  };

  const rating = getRating(score);
  const percentage = (score / maxScore) * 100;
  const strokeDasharray = `${percentage} 100`;

  return (
    <div className="w-full max-w-2xl mx-auto z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-500 to-accent-500" />
        
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Results</h2>

        {/* Circular Chart */}
        <div className="relative w-48 h-48 mx-auto mb-8 flex flex-col items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
            {/* Background Circle */}
            <path
              className="text-slate-100"
              strokeWidth="3"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            {/* Foreground Circle */}
            <motion.path
              initial={{ strokeDasharray: "0 100" }}
              animate={{ strokeDasharray: strokeDasharray }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-primary-500"
              strokeWidth="3"
              strokeDasharray={strokeDasharray}
              stroke="currentColor"
              fill="none"
              strokeLinecap="round"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-5xl font-black text-slate-900 tracking-tighter">{score}</span>
            <span className="text-slate-400 font-medium text-sm">out of 5</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className={`inline-flex items-center gap-2 px-6 py-2 rounded-full border ${rating.bg} ${rating.border} ${rating.color} font-bold text-lg mb-4 shadow-sm relative`}>
            {rating.color === "text-emerald-500" && <Star className="w-5 h-5 fill-current" />}
            {rating.label}
          </div>
          
          <h3 className="text-2xl font-bold text-slate-800 mb-3">Great job!</h3>
          <p className="text-slate-600 leading-relaxed max-w-md mx-auto">
            You already have strong fundamentals. With guided practice you can become fluent quickly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="pt-6 border-t border-slate-100"
        >
           <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push('/resources')}
            className="w-full px-8 py-5 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-xl font-bold text-xl shadow-xl shadow-primary-500/30 transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Gift className="w-6 h-6 relative z-10" />
            <span className="relative z-10">Unlock Your Free Learning Resource</span>
          </motion.button>
        </motion.div>

      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center text-slate-500 text-sm flex items-center justify-center gap-2"
      >
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>10,000+ students improving their English</span>
      </motion.div>
    </div>
  );
}
