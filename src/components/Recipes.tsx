"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Recipe {
  id: string;
  name: string;
  category: string;
  description: string;
  spicesUsed: string[];
  prepTime: string;
  cookTime: string;
  steps: string[];
  accentColor: string;
}

const recipes: Recipe[] = [
  {
    id: "sambar",
    name: "Traditional Kerala Sambar",
    category: "Lentil Stew",
    description: "A soul-warming, rich lentil stew simmered with garden-fresh drumsticks, pumpkins, and a unique roasted spice seasoning.",
    spicesUsed: ["Sambar Powder", "Coriander Powder", "Chilli Powder"],
    prepTime: "15 mins",
    cookTime: "25 mins",
    accentColor: "#2E9E45",
    steps: [
      "Boil 1/2 cup toor dal with a pinch of turmeric until fully cooked and mushy.",
      "Cook mixed vegetables (drumsticks, pumpkin, okra) in tamarind juice with salt until tender.",
      "Stir in the cooked dal, then add 2 tablespoons of Tasty Rootz Sambar Powder and 1/2 tsp Coriander Powder.",
      "Simmer on medium heat for 10 minutes until aromatic and flavors meld together perfectly.",
      "Heat coconut oil, temper mustard seeds, shallots, dry red chillies, and curry leaves. Pour over hot sambar.",
    ],
  },
  {
    id: "egg-roast",
    name: "Fiery Malabar Egg Roast",
    category: "Side Dish / Gravy",
    description: "Boiled eggs coated in a caramelized red onion gravy loaded with aromatic herbs and fiery traditional Kerala spices.",
    spicesUsed: ["Garam Masala", "Chilli Powder", "Coriander Powder"],
    prepTime: "10 mins",
    cookTime: "20 mins",
    accentColor: "#C8921A",
    steps: [
      "Hard boil 4 eggs, peel them, and make shallow vertical slits along the sides.",
      "Heat coconut oil in a deep pan. Sauté 3 finely sliced onions, ginger-garlic paste until dark brown.",
      "Add 1 tsp Tasty Rootz Chilli Powder, 1 tsp Coriander Powder, and 1/2 tsp Garam Masala. Sauté until oil separates.",
      "Add a splash of warm water and salt. Stir in the boiled eggs and coat thoroughly in the thick gravy.",
      "Simmer on low heat for 5 minutes. Garnish with roasted curry leaves and serve with appam or parotta.",
    ],
  },
  {
    id: "podi-idli",
    name: "Spicy Podi Idli Toss",
    category: "Quick Breakfast",
    description: "Soft, fluffy steamed rice cakes tossed in a generous coating of roasted coconut chutney powder and warm melted ghee.",
    spicesUsed: ["Coconut Chutney Powder"],
    prepTime: "5 mins",
    cookTime: "10 mins",
    accentColor: "#4DB860",
    steps: [
      "Prepare or steam 8 mini idlis (or regular idlis cut into bite-sized quarters).",
      "Heat 2 tablespoons of organic ghee or raw sesame oil in a wide pan.",
      "Add 3-4 tablespoons of Tasty Rootz Coconut Chutney Powder and toast lightly on very low heat for 20 seconds.",
      "Toss the hot steamed idlis into the pan, coating every side with the spiced oil mixture.",
      "Sauté for 1 minute until idlis absorb the spice blend. Serve warm as a flavorful breakfast or snack.",
    ],
  },
];

export default function Recipes() {
  const [activeRecipeId, setActiveRecipeId] = useState<string>("sambar");
  const activeRecipe = recipes.find((r) => r.id === activeRecipeId) || recipes[0];

  return (
    <section id="recipes" className="px-6 py-24 relative" style={{ background: "#F0FAF1" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-widest text-xs sm:text-sm">
            Spice & Soul
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 text-glow-green" style={{ color: "#1A3020" }}>
            Kitchen Cooking Helper
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-200 mx-auto mt-4 rounded-full" />
          <p className="mt-6 text-base sm:text-lg leading-relaxed font-light" style={{ color: "#3D6648" }}>
            Discover how easy it is to recreate authentic, restaurant-quality traditional dishes using our organic spice blends.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2 px-2 block">
              Select a Dish:
            </span>
            {recipes.map((recipe) => (
              <button
                key={recipe.id}
                onClick={() => setActiveRecipeId(recipe.id)}
                className={`text-left p-6 rounded-3xl border transition-all duration-300 focus:outline-none flex flex-col ${
                  activeRecipeId === recipe.id
                    ? "bg-white border-green-400 shadow-lg shadow-green-100 translate-x-1"
                    : "bg-white/60 border-green-100 hover:border-green-300 hover:bg-white"
                }`}
              >
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md inline-block mb-2 border"
                  style={{
                    background: activeRecipeId === recipe.id ? recipe.accentColor + "18" : "#EBF7ED",
                    color: recipe.accentColor,
                    borderColor: recipe.accentColor + "30",
                  }}
                >
                  {recipe.category}
                </span>
                <h3 className="text-lg font-bold" style={{ color: "#1A3020" }}>
                  {recipe.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs mt-3" style={{ color: "#3D6648" }}>
                  <svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Cook: {recipe.cookTime}
                </div>
              </button>
            ))}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRecipe.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-white rounded-3xl border border-green-100 shadow-lg shadow-green-100/60 p-8 sm:p-10 h-full flex flex-col justify-between relative overflow-hidden"
              >
                {/* Accent top strip */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
                  style={{ background: `linear-gradient(to right, ${activeRecipe.accentColor}, ${activeRecipe.accentColor}60)` }}
                />

                <div>
                  <div className="flex flex-wrap gap-4 items-center justify-between border-b border-green-100 pb-6 mb-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: activeRecipe.accentColor }}>
                        Recipe Instructions
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold mt-1" style={{ color: "#1A3020" }}>
                        {activeRecipe.name}
                      </h3>
                    </div>
                    <div className="flex gap-3 text-xs font-semibold">
                      <span className="bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded-lg">Prep: {activeRecipe.prepTime}</span>
                      <span className="bg-green-50 border border-green-200 text-green-700 px-3 py-1.5 rounded-lg">Cook: {activeRecipe.cookTime}</span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed font-light mb-6" style={{ color: "#3D6648" }}>
                    {activeRecipe.description}
                  </p>

                  {/* Spices used */}
                  <div className="mb-8">
                    <h4 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-3">
                      Spices From Our Shop:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeRecipe.spicesUsed.map((spice) => (
                        <span
                          key={spice}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 border"
                          style={{
                            background: activeRecipe.accentColor + "12",
                            color: activeRecipe.accentColor,
                            borderColor: activeRecipe.accentColor + "25",
                          }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: activeRecipe.accentColor }} />
                          {spice}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Steps */}
                  <div>
                    <h4 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-4">
                      Cooking Steps:
                    </h4>
                    <ol className="space-y-4">
                      {activeRecipe.steps.map((step, idx) => (
                        <li key={idx} className="flex gap-4 items-start text-sm leading-relaxed">
                          <span
                            className="w-6 h-6 rounded-full text-white font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5"
                            style={{ background: activeRecipe.accentColor }}
                          >
                            {idx + 1}
                          </span>
                          <span className="font-light" style={{ color: "#243D2B" }}>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-green-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <span className="text-xs italic font-light" style={{ color: "#4DB860" }}>
                    Made delicious with Tasty Rootz stone-ground masala blends.
                  </span>
                  <a
                    href="#products"
                    className="px-6 py-3 rounded-full text-white font-extrabold text-xs tracking-wider uppercase transition shadow-md"
                    style={{ background: activeRecipe.accentColor }}
                  >
                    View Spice Blends →
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
