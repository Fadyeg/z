"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface FloatingItem {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  type: "heart" | "sparkle";
}

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  particles: Array<{
    dx: number;
    dy: number;
    rot: number;
    symbol: string;
    isGold: boolean;
  }>;
}

const SYMBOLS = ["❤️", "✨", "💖", "✦", "🌸"];

export default function AmbientEffects() {
  const [items, setItems] = useState<FloatingItem[]>([]);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  useEffect(() => {
    const generated: FloatingItem[] = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: (i * 3.7 + Math.random() * 4) % 98,
      size: i % 3 === 0 ? 12 + (i % 4) * 3 : 4 + (i % 5),
      duration: 12 + (i % 7) * 2.5,
      delay: -(i * 1.1),
      opacity: 0.22 + (i % 5) * 0.08,
      type: i % 2 === 0 ? "heart" : "sparkle",
    }));
    setItems(generated);
  }, []);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const id = Date.now() + Math.random();
      const particles = Array.from({ length: 6 }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / 6 + (Math.random() - 0.5) * 0.5;
        const dist = 28 + Math.random() * 34;
        return {
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 18,
          rot: (Math.random() - 0.5) * 60,
          symbol: SYMBOLS[idx % SYMBOLS.length],
          isGold: idx % 2 === 1,
        };
      });

      setBursts((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY, particles }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 900);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {items.map((item) =>
          item.type === "heart" ? (
            <div
              key={item.id}
              className="animate-float-up absolute -bottom-8 text-primary"
              style={{
                left: `${item.left}%`,
                animationDuration: `${item.duration}s`,
                animationDelay: `${item.delay}s`,
                opacity: item.opacity,
              }}
            >
              <Heart
                style={{ width: item.size, height: item.size }}
                className="fill-primary/70 text-primary/80"
              />
            </div>
          ) : (
            <div
              key={item.id}
              className="animate-twinkle absolute rounded-full bg-gold"
              style={{
                left: `${item.left}%`,
                top: `${(item.id * 11.3) % 95}%`,
                width: item.size,
                height: item.size,
                animationDuration: `${2.5 + (item.id % 4)}s`,
                animationDelay: `${(item.id % 5) * 0.4}s`,
                boxShadow: "0 0 10px rgba(238, 192, 91, 0.75)",
              }}
            />
          )
        )}
      </div>

      {/* Click bursts */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="absolute"
            style={{ left: burst.x, top: burst.y }}
          >
            {burst.particles.map((p, idx) => (
              <span
                key={idx}
                className="animate-click-pop absolute text-sm select-none"
                style={
                  {
                    color: p.isGold ? "var(--gold)" : "var(--primary)",
                    "--dx": `${p.dx}px`,
                    "--dy": `${p.dy}px`,
                    "--rot": `${p.rot}deg`,
                  } as React.CSSProperties
                }
              >
                {p.symbol}
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
