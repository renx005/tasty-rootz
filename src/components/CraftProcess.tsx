"use client";

import { motion, Variants } from "framer-motion";

interface Step {
  num: string;
  title: string;
  description: string;
  details: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    num: "01",
    title: "Handpicked Purity",
    description: "Sourced directly from organic farmers who practice ethical and premium farming methods.",
    details: "We examine every batch for seed size, moisture levels, and absolute purity, choosing only prime spice pods.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Sun-Dried Preservation",
    description: "Naturally dried under sun heat to protect and retain core essential oils and deep color.",
    details: "Avoiding commercial dehydrators ensures the volatile oil content—where all the medicinal value lies—remains locked inside.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.727l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Stone Grounding",
    description: "Slowly milled in traditional grinding chambers to prevent temperature rises.",
    details: "Industrial milling heats spices, evaporating essential oils. Our slow, stone-ground process preserves rich aromas and intense flavor profiles.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Flavour-Locked Seal",
    description: "Packed immediately in food-grade, airtight pouches that block out light and humidity.",
    details: "This high-barrier shielding guarantees that the day you open the pouch in your kitchen, you smell the exact same aroma as the day it was ground.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function CraftProcess() {
  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="process" className="px-6 py-24 relative overflow-hidden" style={{ background: "#EBF7ED" }}>
      {/* Decorative bg blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-green-300/20 to-transparent rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-green-600 font-semibold uppercase tracking-widest text-xs sm:text-sm">
            How We Do It
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 text-glow-green" style={{ color: "#1A3020" }}>
            The Tasty Rootz Method
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-200 mx-auto mt-4 rounded-full" />
          <p className="mt-6 text-base sm:text-lg leading-relaxed font-light" style={{ color: "#3D6648" }}>
            We preserve century-old culinary techniques to bring you spice powders exactly the way our grandmothers ground them: fresh, intense, and completely pure.
          </p>
        </div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              variants={cardVariants}
              className="bg-white rounded-3xl p-8 flex flex-col justify-between relative group hover:-translate-y-2 transition-all duration-300 shadow-md shadow-green-100 border border-green-100 hover:shadow-xl hover:shadow-green-200/50 hover:border-green-300"
            >
              {/* Connector line */}
              {index < 3 && (
                <div className="hidden lg:block absolute top-12 left-[calc(100%-1rem)] w-8 border-t-2 border-dashed border-green-300 z-0 pointer-events-none" />
              )}

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-all duration-300">
                    {step.icon}
                  </div>
                  <span className="text-4xl font-extrabold select-none" style={{ color: "#D8F3DC" }}>
                    {step.num}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-green-700 transition duration-300" style={{ color: "#1A3020" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4 font-light" style={{ color: "#3D6648" }}>
                  {step.description}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-green-100 text-xs font-light leading-relaxed" style={{ color: "#4DB860" }}>
                {step.details}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 bg-white max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 text-center border border-green-200 relative shadow-lg shadow-green-100"
        >
          <div className="absolute top-4 left-6 text-6xl font-serif leading-none select-none" style={{ color: "#B7E8BE" }}>"</div>
          <p className="text-lg sm:text-xl md:text-2xl italic font-serif leading-relaxed px-4 relative z-10" style={{ color: "#243D2B" }}>
            No preservatives, no chemical additives for color enrichment, and absolutely zero fillers. Just 100% natural, raw ingredients cleaned and ground with patience. That is the Tasty Rootz guarantee.
          </p>
          <div className="font-semibold text-xs tracking-widest uppercase mt-6 relative z-10 text-green-500">
            — Made for kitchens that respect flavour
          </div>
        </motion.div>
      </div>
    </section>
  );
}
