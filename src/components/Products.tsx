"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
  name: string;
  image: string;
  description: string;
  category: "Essential Powders" | "Speciality Masalas" | "Traditional Blends";
  heatLevel: number;
  benefits: string;
  pairings: string;
  aroma: string;
  prices: { [key: string]: number };
}

const products: Product[] = [
  {
    name: "Chilli Powder",
    image: "/images/chilli-powder.jpeg",
    description: "Authentic homemade chilli powder with rich colour and intense aroma.",
    category: "Essential Powders",
    heatLevel: 4,
    benefits: "Boosts metabolism, high in Vitamin C, helps clear congestion.",
    pairings: "Spicy curries, dry roasts, vegetable stirs, and marinades.",
    aroma: "Fiery, sharp, and deeply punchy",
    prices: { "100g": 60, "250g": 140, "500g": 260 },
  },
  {
    name: "Kashmiri Chilli Powder",
    image: "/images/kashmiri-chilli.jpeg",
    description: "Mild heat with vibrant natural crimson colour for authentic rich dishes.",
    category: "Essential Powders",
    heatLevel: 2,
    benefits: "Aids circulation, packed with antioxidants, skin-friendly vitamins.",
    pairings: "Tandoori starters, creamy tomato gravies, biryanis, and stews.",
    aroma: "Mildly sweet, smoky, and warm",
    prices: { "100g": 80, "250g": 180, "500g": 340 },
  },
  {
    name: "Coriander Powder",
    image: "/images/coriander-powder.jpeg",
    description: "Freshly milled coriander seeds with warm, sweet earthy citrus notes.",
    category: "Essential Powders",
    heatLevel: 1,
    benefits: "Cooling effect on stomach, helps control blood sugar, aids digestion.",
    pairings: "Sambar, roasted root vegetables, aromatic gravies, and soups.",
    aroma: "Mildly sweet, lemony, and herbaceous",
    prices: { "100g": 50, "250g": 110, "500g": 210 },
  },
  {
    name: "Sambar Powder",
    image: "/images/sambar-powder.jpeg",
    description: "Traditional homemade sambar masala crafted for authentic temple-style taste.",
    category: "Speciality Masalas",
    heatLevel: 3,
    benefits: "High in dietary fibre, contains healing turmeric and digestion-assisting cumin.",
    pairings: "Authentic South Indian Sambar, dry potato roast, lentil dishes.",
    aroma: "Roasty, earthy, highly complex, and soul-satisfying",
    prices: { "100g": 90, "250g": 210, "500g": 395 },
  },
  {
    name: "Garam Masala",
    image: "/images/garam-masala.jpeg",
    description: "Highly aromatic, premium spice blend made with 12 carefully selected whole spices.",
    category: "Speciality Masalas",
    heatLevel: 4,
    benefits: "Improves gut absorption, helps reduce inflammation, warming properties.",
    pairings: "North and South Indian meat curries, paneer dishes, biryani garnishing.",
    aroma: "Luxurious, sweet-spicy, intense, and deeply warming",
    prices: { "100g": 120, "250g": 280, "500g": 530 },
  },
  {
    name: "Coconut Chutney Powder",
    image: "/images/coconut-chutney.jpeg",
    description: "Traditional homemade chutney powder packed with toasted coconut and spice.",
    category: "Traditional Blends",
    heatLevel: 3,
    benefits: "Healthy medium-chain fatty acids, provides sustained energy, protein-rich lentils.",
    pairings: "Idli, dosa, hot rice with a spoonful of ghee or sesame oil.",
    aroma: "Nutty, roasted coconut, and comforting spicy undertones",
    prices: { "100g": 85, "250g": 200, "500g": 380 },
  },
  {
    name: "Puttu Podi",
    image: "/images/puttu-podi.jpeg",
    description: "Premium stone-ground red rice flour prepared traditionally for soft steamed puttu.",
    category: "Traditional Blends",
    heatLevel: 0,
    benefits: "Gluten-free, highly digestible, keeps you full for longer breakfast periods.",
    pairings: "Steamed Puttu served with Kadala curry, green gram, or banana.",
    aroma: "Fresh toasted earthy grain",
    prices: { "100g": 40, "250g": 95, "500g": 180 },
  },
];

export default function Products() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [selectedWeights, setSelectedWeights] = useState<{ [key: string]: string }>({
    "Chilli Powder": "250g",
    "Kashmiri Chilli Powder": "250g",
    "Coriander Powder": "250g",
    "Sambar Powder": "250g",
    "Garam Masala": "250g",
    "Coconut Chutney Powder": "250g",
    "Puttu Podi": "250g",
  });

  const categories = ["All", "Essential Powders", "Speciality Masalas", "Traditional Blends"];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (filteredProducts.length === 0) return;
    const timer = setInterval(() => handleNext(), 7000);
    return () => clearInterval(timer);
  }, [index, filteredProducts.length]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? filteredProducts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === filteredProducts.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    setIndex(0);
  }, [selectedCategory, searchQuery]);

  const getVisibleProducts = () => {
    if (filteredProducts.length === 0) return [];
    if (filteredProducts.length <= 3) return filteredProducts;
    return [
      filteredProducts[index % filteredProducts.length],
      filteredProducts[(index + 1) % filteredProducts.length],
      filteredProducts[(index + 2) % filteredProducts.length],
    ];
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 50 : -50, opacity: 0, scale: 0.95 }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3, ease: "easeIn" },
    }),
  };

  const getWhatsAppLink = (name: string, weight: string) => {
    const text = encodeURIComponent(
      `Hi Tasty Rootz! I would like to order:\n🌱 *${name}* (${weight})\n\nPlease confirm availability and payment details. Thank you!`
    );
    return `https://wa.me/917025440117?text=${text}`;
  };

  return (
    <section id="products" className="px-6 py-24 max-w-7xl mx-auto relative">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-green-200/40 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 rounded-full bg-gold-200/20 blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-green-600 font-semibold uppercase tracking-widest text-xs sm:text-sm">
            Handcrafted Flavours
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 text-glow-green" style={{ color: "#1A3020" }}>
            Our Spices & Blends
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-200 mx-auto mt-4 rounded-full" />
          <p className="mt-6 text-base sm:text-lg leading-relaxed font-light" style={{ color: "#3D6648" }}>
            No preservatives. No artificial colors. Only authentic, traditionally prepared homemade purity designed to elevate your everyday meals.
          </p>
        </motion.div>
      </div>

      {/* Toolbar */}
      <div className="mb-14 flex flex-col md:flex-row gap-6 justify-between items-center bg-white/80 backdrop-blur-md p-4 sm:p-6 rounded-3xl border border-green-100 shadow-lg shadow-green-100/50">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 focus:outline-none ${
                selectedCategory === cat ? "text-white font-bold" : "text-bark-700 hover:text-green-700 hover:bg-green-50"
              }`}
            >
              {selectedCategory === cat && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-gradient-to-tr from-green-600 to-green-500 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat === "All" ? "All Blends" : cat}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search our spices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-5 py-3 rounded-full bg-green-50 border border-green-200 text-bark-900 placeholder-green-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-300 transition text-sm"
          />
          <svg className="w-4 h-4 text-green-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 hover:text-green-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Products Slider */}
      {filteredProducts.length > 0 && (
        <div className="relative w-full mx-auto flex flex-col">
          <div className="overflow-hidden w-full px-2 py-4">
            <motion.div layout className="flex gap-4 sm:gap-6 lg:gap-8">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                {getVisibleProducts().map((product) => {
                  const currentWeight = selectedWeights[product.name];
                  const currentPrice = product.prices[currentWeight];
                  return (
                    <motion.div
                      layout
                      key={product.name}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="bg-white rounded-3xl overflow-hidden shadow-md shadow-green-100/60 border border-green-100 flex flex-col group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.33rem)] flex-shrink-0 transition-shadow hover:shadow-xl hover:shadow-green-200/50"
                    >
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden bg-green-50">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          sizes="(max-width: 1200px) 33vw, 100vw"
                        />
                        {/* Category tag */}
                        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-green-200 text-green-700 text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                          {product.category}
                        </span>
                        {/* Heat level */}
                        {product.heatLevel > 0 && (
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-0.5 border border-red-100 shadow-sm">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className={`w-3 h-3 ${i < product.heatLevel ? "text-red-500 fill-current" : "text-gray-200 fill-current"}`} viewBox="0 0 24 24">
                                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold group-hover:text-green-700 transition duration-300" style={{ color: "#1A3020" }}>
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed font-light line-clamp-2" style={{ color: "#3D6648" }}>
                          {product.description}
                        </p>

                        <div className="mt-auto pt-5 border-t border-green-100 mt-5">
                          {/* Weight selector */}
                          <div className="flex items-center justify-between mb-5">
                            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Size:</span>
                            <div className="flex gap-1.5">
                              {Object.keys(product.prices).map((w) => (
                                <button
                                  key={w}
                                  onClick={() => setSelectedWeights((prev) => ({ ...prev, [product.name]: w }))}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition duration-200 focus:outline-none ${
                                    currentWeight === w
                                      ? "bg-green-600 text-white shadow-sm"
                                      : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
                                  }`}
                                >
                                  {w}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Price + CTAs */}
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <span className="text-xs text-green-400 block font-light">
                                Price available on request via WhatsApp
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => setActiveModalProduct(product)}
                                className="px-4 py-3 rounded-xl border border-green-200 hover:border-green-400 text-green-600 hover:bg-green-50 transition duration-300"
                                title="Quick View"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              </button>
                              <a
                                href={getWhatsAppLink(product.name, currentWeight)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm tracking-wide transition shadow-md shadow-green-200 flex items-center gap-2"
                              >
                                Order
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border-2 border-green-200 hover:border-green-400 text-green-600 hover:text-green-700 flex items-center justify-center hover:bg-green-50 transition focus:outline-none"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-[200px]">
              {filteredProducts.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => { setDirection(idx > index ? 1 : -1); setIndex(idx); }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === idx ? "w-8 bg-green-500" : "w-2.5 bg-green-200"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border-2 border-green-200 hover:border-green-400 text-green-600 hover:text-green-700 flex items-center justify-center hover:bg-green-50 transition focus:outline-none"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 bg-green-50 rounded-3xl border border-dashed border-green-200 max-w-lg mx-auto"
        >
          <p className="text-green-700 font-medium">No spices match your selection.</p>
          <button
            onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
            className="mt-6 px-5 py-2.5 bg-green-600 text-white rounded-full hover:bg-green-700 transition font-bold text-xs"
          >
            Clear Filters
          </button>
        </motion.div>
      )}

      {/* Quick View Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-green-950/40 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveModalProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-green-100 relative"
            >
              <button
                onClick={() => setActiveModalProduct(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-green-50 hover:bg-green-100 text-green-700 flex items-center justify-center transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-full min-h-[280px]">
                  <Image src={activeModalProduct.image} alt={activeModalProduct.name} fill className="object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none" />
                </div>
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-green-600 font-bold uppercase tracking-widest bg-green-50 px-3 py-1.5 rounded-full inline-block mb-3 border border-green-200">
                      {activeModalProduct.category}
                    </span>
                    <h3 className="text-2xl font-extrabold" style={{ color: "#1A3020" }}>{activeModalProduct.name}</h3>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
                      {activeModalProduct.heatLevel > 0 && (
                        <span className="text-red-500">Heat: {activeModalProduct.heatLevel}/5 🌶</span>
                      )}
                      <span className="text-green-700 italic">{activeModalProduct.aroma}</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed font-light" style={{ color: "#3D6648" }}>{activeModalProduct.description}</p>
                    <div className="mt-5 space-y-3">
                      <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                        <h4 className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1.5">Traditional Benefits</h4>
                        <p className="text-xs leading-relaxed font-light" style={{ color: "#3D6648" }}>{activeModalProduct.benefits}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                        <h4 className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1.5">Culinary Pairings</h4>
                        <p className="text-xs leading-relaxed font-light" style={{ color: "#3D6648" }}>{activeModalProduct.pairings}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-5 border-t border-green-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-green-400 block font-light">Price available on request via WhatsApp</span>
                    </div>
                    <a
                      href={getWhatsAppLink(activeModalProduct.name, selectedWeights[activeModalProduct.name])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white text-sm font-bold tracking-wide transition shadow-md flex items-center gap-2"
                    >
                      Buy on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}