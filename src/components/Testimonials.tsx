"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    city: "Madrid, Spain",
    text: "I used to freeze during video calls with my international team. After 3 months here, I actually led our last quarterly meeting in English. The 1-on-1 practice is a game changer.",
    img: "https://i.pravatar.cc/150?img=32",
    rating: 5,
  },
  {
    name: "Hiroshi Tanaka",
    city: "Tokyo, Japan",
    text: "Grammar books didn't help me speak. This platform did. The trainers are so patient and the feedback is immediate and actionable. Worth every penny.",
    img: "https://i.pravatar.cc/150?img=11",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    city: "Mexico City",
    text: "I got the promotion I wanted! The interview prep sessions gave me the confidence I needed to answer tough questions without translating in my head first.",
    img: "https://i.pravatar.cc/150?img=5",
    rating: 5,
  },
  {
    name: "David Chen",
    city: "Vancouver, Canada",
    text: "Finally, a platform that understands that speaking is different from writing. I love the real-world scenarios. Highly recommend to anyone stuck at intermediate level.",
    img: "https://i.pravatar.cc/150?img=15",
    rating: 4,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Real Students. <span className="gradient-text">Real Results.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Don't just take our word for it. Hear from people who have transformed their English speaking skills and their careers.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel */}
          <div className="relative min-h-[300px] flex items-center justify-center">
            {testimonials.map((testimonial, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={idx}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : 50,
                    scale: isActive ? 1 : 0.9,
                    position: isActive ? "relative" : "absolute",
                    zIndex: isActive ? 10 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="w-full bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50"
                >
                  <Quote className="w-12 h-12 text-primary-200 mb-6" />
                  <div className="flex text-yellow-500 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-slate-800 leading-relaxed mb-8 font-medium italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img src={testimonial.img} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md w-14 h-14" />
                    <div>
                      <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                      <p className="text-slate-500 text-sm">{testimonial.city}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === activeIndex ? "bg-primary-500 w-8" : "bg-slate-300 hover:bg-slate-400"}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
