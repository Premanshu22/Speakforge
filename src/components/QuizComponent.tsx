"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, ArrowRight, Loader2, ShieldCheck } from "lucide-react";

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Choose the correct sentence.",
    options: [
      "I have went to the store yesterday.",
      "I went to the store yesterday.",
      "I go to the store yesterday.",
      "I was going to the store yesterday."
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    text: "Fill in the blank: She is _____ than her sister.",
    options: ["more tall", "tallest", "taller", "most tall"],
    correctAnswer: 2,
  },
  {
    id: 3,
    text: "Choose the best response to: 'Would you mind helping me?'",
    options: [
      "Yes, I would.",
      "No, not at all.",
      "Yes, please.",
      "No, I mind."
    ],
    correctAnswer: 1,
  },
  {
    id: 4,
    text: "Grammar check: Which sentence is grammatically correct?",
    options: [
      "There is many people here.",
      "Their are many people here.",
      "They're are many people here.",
      "There are many people here."
    ],
    correctAnswer: 3,
  },
  {
    id: 5,
    text: "Conversation understanding: If someone says 'It's raining cats and dogs', they mean:",
    options: [
      "Animals are falling from the sky.",
      "It's raining heavily.",
      "They are going to the pet store.",
      "They forgot their umbrella."
    ],
    correctAnswer: 1,
  },
];

export default function QuizComponent() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => {
    if (selectedOption !== null) {
      const newAnswers = [...answers, selectedOption];
      setAnswers(newAnswers);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        submitQuiz(newAnswers);
      }
    }
  };

  const submitQuiz = (finalAnswers: number[]) => {
    setIsSubmitting(true);
    
    // Calculate score
    let score = 0;
    finalAnswers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) {
        score++;
      }
    });

    // Simulate API delay, then navigate
    setTimeout(() => {
      router.push(`/result?score=${score}`);
    }, 1500);
  };

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion) / questions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto relative z-10">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm font-medium text-primary-600">
            {Math.round(progress)}% Completed
          </span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Quiz Card */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
        {/* Background Decorative Blob */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-50 rounded-full blur-3xl pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {!isSubmitting ? (
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 leading-tight">
                {currentQ.text}
              </h2>

              <div className="space-y-4 mb-10">
                {currentQ.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedOption(index)}
                    whileHover={{ scale: selectedOption === index ? 1 : 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full text-left p-5 rounded-2xl flex items-center justify-between transition-all duration-200 border-2 
                      ${selectedOption === index 
                        ? "border-primary-500 bg-primary-50 shadow-md" 
                        : "border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50"
                      }`}
                  >
                    <span className={`text-lg transition-colors ${selectedOption === index ? "text-primary-900 font-medium" : "text-slate-700"}`}>
                      {option}
                    </span>
                    {selectedOption === index ? (
                      <CheckCircle2 className="w-6 h-6 text-primary-600 shrink-0" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300 shrink-0" />
                    )}
                  </motion.button>
                ))}
              </div>

              <div className="flex justify-end">
                <AnimatePresence>
                  {selectedOption !== null && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNext}
                      className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center gap-2"
                    >
                      {currentQuestion === questions.length - 1 ? "Submit Quiz" : "Next Question"}
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 flex flex-col items-center justify-center text-center relative z-10"
            >
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6 relative">
                <Loader2 className="w-10 h-10 text-primary-600 animate-spin absolute" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Results</h3>
              <p className="text-slate-500">Calculating your English proficiency score...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>10,000+ students improving their English</span>
      </div>
    </div>
  );
}
