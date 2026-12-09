"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

const INTRO_LINES = [
  "هذا الموقع صُنع لشخص واحد فقط...",
  "زينب ❤️",
  "إذا كنتِ تقرئين هذه الكلمات الآن، فاعلمي أن هناك شخصًا يحبكِ أكثر مما يستطيع التعبير بالكلمات.",
];

interface IntroSplashProps {
  onEnter: () => void;
}

export default function IntroSplash({ onEnter }: IntroSplashProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [doneTyping, setDoneTyping] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (doneTyping) return;
    const currentLine = INTRO_LINES[lineIndex];
    if (charIndex < currentLine.length) {
      const timer = window.setTimeout(() => {
        setCharIndex((c) => c + 1);
      }, 42);
      return () => window.clearTimeout(timer);
    }

    if (lineIndex < INTRO_LINES.length - 1) {
      const pause = window.setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 700);
      return () => window.clearTimeout(pause);
    } else {
      const finish = window.setTimeout(() => {
        setDoneTyping(true);
      }, 450);
      return () => window.clearTimeout(finish);
    }
  }, [charIndex, lineIndex, doneTyping]);

  const handleClose = () => {
    setDismissed(true);
    onEnter();
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
          style={{
            background:
              "radial-gradient(circle at center, #461723 0%, #2d0f17 60%, #19070c 100%)",
          }}
        >
          {/* Ambient glow orbs */}
          <div className="pointer-events-none absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/15 blur-[110px]" />
          <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />

          <div className="relative z-10 flex max-w-2xl flex-col items-center gap-6">
            <div className="space-y-4 font-heading">
              {INTRO_LINES.map((line, idx) => {
                if (idx > lineIndex) return null;
                const text =
                  idx < lineIndex ? line : line.slice(0, charIndex);
                const isActive = idx === lineIndex && !doneTyping;
                const isName = idx === 1;

                return (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={
                      isName
                        ? "text-gradient-gold text-5xl font-bold md:text-7xl drop-glow"
                        : "text-xl leading-relaxed text-foreground/95 md:text-2xl"
                    }
                  >
                    {text}
                    {isActive && (
                      <span className="mr-1 inline-block animate-pulse text-gold">
                        |
                      </span>
                    )}
                  </motion.p>
                );
              })}
              {doneTyping && (
                <span className="inline-block animate-pulse text-xl text-gold">
                  |
                </span>
              )}
            </div>

            {doneTyping && (
              <motion.button
                type="button"
                onClick={handleClose}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="glow-rose mt-4 inline-flex cursor-pointer items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground transition hover:brightness-110"
              >
                <Heart className="h-5 w-5 fill-white text-white" />
                <span>ادخلي إلى قلبي</span>
              </motion.button>
            )}
          </div>

          <p className="absolute bottom-8 text-sm tracking-wide text-muted-foreground/80">
            من فادي... إلى زينب
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
