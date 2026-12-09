"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PUPPY_MESSAGES = [
  "زينب... فادي يحبكِ بصدق ❤️",
  "أنا مجرد كلب صغير لكن حتى أنا أعرف أنه يفتقدكِ 🐶",
  "أعتقد أنه يستحق فرصة أخرى 🥺",
  "كل يوم يسألني: هل ستسامحه زينب؟",
  "لا تخبري أحدًا... لكنه يبتسم كلما ذُكر اسمكِ ❤️",
];

export default function PuppyMascot() {
  const [leftPct, setLeftPct] = useState(78);
  const [flip, setFlip] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);

  useEffect(() => {
    const moveInterval = window.setInterval(() => {
      const next = 40 + Math.random() * 50;
      setLeftPct((prev) => {
        setFlip(next < prev);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(moveInterval);
  }, []);

  useEffect(() => {
    const showMessage = () => {
      const msg =
        PUPPY_MESSAGES[Math.floor(Math.random() * PUPPY_MESSAGES.length)];
      setBubble(msg);
      window.setTimeout(() => {
        setBubble(null);
      }, 4500);
    };

    const initialTimer = window.setTimeout(showMessage, 3200);
    const bubbleInterval = window.setInterval(showMessage, 9500);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(bubbleInterval);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed bottom-3 z-30 transition-all duration-[3500ms] ease-in-out"
      style={{ left: `${leftPct}%`, transform: "translateX(-50%)" }}
    >
      <div className="relative flex flex-col items-center">
        <AnimatePresence>
          {bubble && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              className="glass-strong mb-2 max-w-[210px] rounded-2xl px-3.5 py-2 text-center text-xs leading-relaxed text-foreground shadow-lg"
            >
              {bubble}
            </motion.div>
          )}
        </AnimatePresence>

        <img
          src="/puppy.png"
          alt="جرو لطيف يتجول في الموقع"
          className="h-20 w-20 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] transition-transform duration-700"
          style={{ transform: flip ? "scaleX(-1)" : "scaleX(1)" }}
        />
      </div>
    </div>
  );
}
