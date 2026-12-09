"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, X } from "lucide-react";

export const HIDDEN_HEART_POSITIONS = [
  { id: 1, top: "14%", left: "88%" },
  { id: 2, top: "28%", left: "8%" },
  { id: 3, top: "45%", left: "91%" },
  { id: 4, top: "62%", left: "7%" },
  { id: 5, top: "77%", left: "89%" },
  { id: 6, top: "90%", left: "11%" },
];

interface HiddenHeartsProps {
  foundIds: number[];
  onFind: (id: number) => void;
  showModal: boolean;
  onCloseModal: () => void;
}

export default function HiddenHearts({
  foundIds,
  onFind,
  showModal,
  onCloseModal,
}: HiddenHeartsProps) {
  return (
    <>
      {HIDDEN_HEART_POSITIONS.map((pos) => {
        if (foundIds.includes(pos.id)) return null;
        return (
          <motion.button
            key={pos.id}
            type="button"
            aria-label="قلب مخبأ"
            onClick={() => onFind(pos.id)}
            whileHover={{ scale: 1.35 }}
            whileTap={{ scale: 0.85 }}
            className="animate-pulse-soft absolute z-20 cursor-pointer rounded-full p-2 text-primary/70 transition hover:text-primary"
            style={{ top: pos.top, left: pos.left }}
          >
            <Heart className="h-5 w-5 fill-primary/60 drop-glow" />
          </motion.button>
        );
      })}

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={onCloseModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong glow-gold relative w-full max-w-md rounded-3xl p-8 text-center"
            >
              <button
                type="button"
                aria-label="إغلاق"
                onClick={onCloseModal}
                className="absolute top-4 left-4 cursor-pointer rounded-full p-1.5 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-gold">
                <Sparkles className="h-8 w-8" />
              </div>

              <h3 className="font-heading text-gradient-gold mb-3 text-3xl font-bold">
                جمعتِ كل القلوب يا زينب
              </h3>

              <p className="text-base leading-relaxed text-foreground/90">
                ستة قلوب وجدتِها... لكن الحقيقة أن لديكِ قلبًا واحدًا فقط هنا،
                وهو قلبي أنا. وجدتِه كله، وهو لكِ وحدكِ، الآن وإلى الأبد ❤️
              </p>

              <button
                type="button"
                onClick={onCloseModal}
                className="mt-6 cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition hover:brightness-110"
              >
                أحتفظ به ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
