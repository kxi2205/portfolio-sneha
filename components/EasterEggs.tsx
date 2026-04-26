"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EasterEggs() {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    console.log(
      "%cWelcome, scholar 🌿", 
      "color: #C2A96A; font-family: serif; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);"
    );
  }, []);

  const addRipple = (e: React.MouseEvent) => {
    const newRipple = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1000);
  };

  return (
    <>
      {/* Hidden Clickable Leaf */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={addRipple}
          className="text-botanical-gold/20 hover:text-botanical-gold/60 transition-colors cursor-pointer p-2"
          title="A hidden relic"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M11 20L7 12L11 4" />
            <path d="M13 20L17 12L13 4" />
            <path d="M12 20V4" />
          </svg>
        </button>
      </div>

      {/* Ripple Effect */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              position: "fixed",
              left: ripple.x - 50,
              top: ripple.y - 50,
              width: 100,
              height: 100,
              borderRadius: "50%",
              backgroundColor: "rgba(46, 139, 87, 0.2)",
              pointerEvents: "none",
              zIndex: 9999,
              boxShadow: "0 0 50px rgba(46, 139, 87, 0.4)",
            }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
