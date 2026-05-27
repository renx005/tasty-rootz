"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface Review {
  id: number;
  name: string;
  location: string;
  quote: string;
  stars: number;
  favoriteBlend: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Prathibha Anna George",
    location: "Kochi, Kerala",
    quote: "The Kashmiri Chilli powder has an incredibly vibrant natural crimson colour without any artificial dyes. The aroma is fiery yet it has a beautiful, sweet mild heat. Fully satisfied!",
    stars: 5,
    favoriteBlend: "Kashmiri Chilli Powder",
  },
  {
    id: 2,
    name: "Laiju Varghese",
    location: "Bangalore, Karnataka",
    quote: "Tasty Rootz Garam Masala is a total game changer in my kitchen! A tiny pinch adds an intense level of warmth and aromatic complexity that big commercial brands simply cannot match.",
    stars: 5,
    favoriteBlend: "Garam Masala",
  },
  {
    id: 3,
    name: "Rena Elza Viju",
    location: "Ernakulam, Kerala",
    quote: "Steaming perfectly soft puttu has always been tricky, but their homemade Puttu Podi makes it crumbly, light, and delicious every time. My family looks forward to weekend breakfasts now!",
    stars: 5,
    favoriteBlend: "Puttu Podi",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => handleNext(), 7000);
    return () => clearInterval(timer);
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const slideVariants: Variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: "easeOut" },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
      transition: { duration: 0.35, ease: "easeIn" },
    }),
  };

  const activeReview = reviews[index];

  return (
    <section id="testimonials" className="px-6 py-24 relative overflow-hidden" style={{ background: "#EBF7ED" }}>
      {/* Ambient blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-green-200/30 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-gold-200/20 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-widest text-xs sm:text-sm">
            Customer Stories
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 text-glow-green" style={{ color: "#1A3020" }}>
            Loved By Home Cooks
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-200 mx-auto mt-4 rounded-full" />
        </div>

        {/* Slider */}
        <div className="relative min-h-[340px] sm:min-h-[280px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeReview.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="bg-white rounded-3xl p-8 sm:p-12 border border-green-100 shadow-lg shadow-green-100/60 relative w-full flex flex-col justify-between"
            >
              {/* Decorative quote mark */}
              <div
                className="absolute -top-3 left-8 text-[100px] font-serif leading-none select-none"
                style={{ color: "#B7E8BE" }}
              >
                "
              </div>

              <div>
                {/* Stars */}
                <div className="flex gap-1.5 mb-5 relative z-10">
                  {[...Array(activeReview.stars)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current text-gold-400" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 italic relative z-10" style={{ color: "#243D2B" }}>
                  {activeReview.quote}
                </p>
              </div>

              {/* Reviewer info */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pt-6 border-t border-green-100">
                <div>
                  <h4 className="text-base font-bold tracking-wide" style={{ color: "#1A3020" }}>
                    {activeReview.name}
                  </h4>
                  <p className="text-xs font-medium text-green-600">{activeReview.location}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "#4DB860" }}>
                    Favourite:
                  </span>
                  <span className="bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                    {activeReview.favoriteBlend}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mt-10">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border-2 border-green-200 hover:border-green-400 text-green-600 hover:text-green-700 flex items-center justify-center hover:bg-green-50 transition focus:outline-none"
            aria-label="Previous review"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDirection(idx > index ? 1 : -1); setIndex(idx); }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === idx ? "w-8 bg-green-500" : "w-2.5 bg-green-200"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border-2 border-green-200 hover:border-green-400 text-green-600 hover:text-green-700 flex items-center justify-center hover:bg-green-50 transition focus:outline-none"
            aria-label="Next review"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
