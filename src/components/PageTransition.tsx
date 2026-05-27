"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function PageTransition() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  const strips = [
    { color: "#1A3020", delay: 0 },
    { color: "#22613A", delay: 0.08 },
    { color: "#2E9E45", delay: 0.16 },
    { color: "#4DB860", delay: 0.24 },
    { color: "#8CD89A", delay: 0.32 },
  ];

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-none">
          {strips.map((strip, i) => (
            <motion.div
              key={i}
              className="h-full flex-1 origin-top"
              style={{ backgroundColor: strip.color }}
              initial={{ y: 0 }}
              animate={{ y: "-100%" }}
              transition={{
                duration: 1.2,
                delay: 0.5 + strip.delay,
                ease: [0.85, 0, 0.15, 1],
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
