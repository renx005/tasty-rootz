"use client";

import { motion, Variants } from "framer-motion";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(240,250,241,0.42), rgba(232,248,234,0.38)),
          url('/images/hero-bg.png')
        `,
      }}
    >
      {/* Very subtle warm radial overlay — keeps image vivid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#1A3020 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Organic Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-md border border-green-300 text-green-700 text-xs sm:text-sm font-bold tracking-wider uppercase mb-8 shadow-sm animate-pulse-green"
        >
          <span className="w-2 h-2 rounded-full bg-green-500" />
          100% Traditional & Homemade
        </motion.div>

        {/* Brand Name - Reveal Effect */}
        <div className="overflow-hidden mb-2 pb-2">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight"
            style={{ color: "#1A3020" }}
          >
            Tasty{" "}
            <span
              className="text-glow-green"
              style={{
                background: "linear-gradient(135deg,#2E9E45 0%,#4DB860 50%,#1E7A32 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Rootz
            </span>
          </motion.h1>
        </div>

        {/* Tagline - Typewriter Effect */}
        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-serif italic tracking-wide mb-6 flex items-center justify-center"
          style={{ color: "#C8921A" }}
        >
          {"Relish in Authentic Flavours".split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, display: "none" }}
              animate={{ opacity: 1, display: "inline-block" }}
              transition={{ delay: 0.8 + index * 0.08, duration: 0.1 }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear", delay: 0.8 }}
            className="inline-block w-[3px] h-6 sm:h-8 bg-[#C8921A] ml-1.5"
          />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed font-medium mb-12 text-white drop-shadow-md"
        >
          Authentic, stone-ground homemade spice blends crafted with handpicked
          ingredients, traditional drying methods, and uncompromised purity.
          Delivered fresh to your kitchen.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto"
        >
          <a
            href="https://wa.me/917025440117"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold tracking-wide transition-all duration-300 shadow-lg shadow-green-300/50 flex items-center justify-center gap-3 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order via WhatsApp
          </a>

          <a
            href="#products"
            className="px-8 py-4 rounded-full border-2 border-white/60 hover:border-white hover:bg-white/20 text-white font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            Explore Spices
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </motion.div>
      </motion.div>

    </section>
  );
}