"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, CheckCircle2 } from "lucide-react";

export default function ResourceDownload() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    
    // Simulate File Download
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadComplete(true);
      
      // Attempt generic download logic without backend
      const element = document.createElement("a");
      const file = new Blob(["Simulated PDF Content for SpeakForge Starter Kit..."], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = "SpeakForge_Starter_Kit.pdf";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 2000);
  };

  return (
    <div className="w-full max-w-xl mx-auto z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-50 rounded-bl-[150px] z-0 pointer-events-none -mt-4 -mr-4" />
        
        <div className="relative z-10 text-center mb-10">
          <div className="w-24 h-24 bg-primary-100/50 text-primary-600 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-sm border border-primary-100 transform -rotate-3 transition-transform hover:rotate-0 duration-300">
            <FileText className="w-12 h-12" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Your Free English Learning Starter Kit</h2>
          <p className="text-slate-600 text-lg">
            Download your free resource to start improving today.
          </p>
        </div>

        <div className="space-y-4 mb-10 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all"
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-lg mb-1">Essential Vocabulary PDF</h4>
              <p className="text-slate-500 text-sm">Most common 1000 words in business English.</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all"
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-lg mb-1">Speaking Practice Checklist</h4>
              <p className="text-slate-500 text-sm">Daily goals to improve rapidly in 90 days.</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all"
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-lg mb-1">Video Lesson Preview</h4>
              <p className="text-slate-500 text-sm">Watch a 5-minute excerpt of our live training.</p>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 pt-6 border-t border-slate-100 text-center">
            
          <motion.button
            whileHover={!isDownloading && !downloadComplete ? { scale: 1.02 } : {}}
            whileTap={!isDownloading && !downloadComplete ? { scale: 0.98 } : {}}
            onClick={handleDownload}
            disabled={isDownloading || downloadComplete}
            className={`w-full py-5 rounded-xl font-bold text-xl shadow-xl transition-all flex items-center justify-center h-[68px] ${
              downloadComplete 
                ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                : "bg-slate-900 text-white shadow-slate-900/20 hover:bg-slate-800"
            }`}
          >
            <AnimatePresence mode="wait">
              {isDownloading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3"
                >
                  <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  >
                     <Download className="w-6 h-6 text-slate-300" />
                  </motion.div>
                  <span>Downloading...</span>
                </motion.div>
              ) : downloadComplete ? (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-6 h-6" />
                  <span>Download Complete</span>
                </motion.div>
              ) : (
                <motion.div
                  key="text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Download className="w-6 h-6" />
                  <span>Download Free Resource</span>
                  <span className="bg-white/20 px-2 py-0.5 rounded text-sm ml-2 font-medium">4.2 MB</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

      </motion.div>
    </div>
  );
}
