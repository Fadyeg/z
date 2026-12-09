"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import AmbientEffects from "@/components/AmbientEffects";
import IntroSplash from "@/components/IntroSplash";
import MusicPlayer, { MusicPlayerHandle } from "@/components/MusicPlayer";
import PuppyMascot from "@/components/PuppyMascot";
import HiddenHearts from "@/components/HiddenHearts";
import {
  ConfessionSection,
  LoveTimerSection,
  MemoryBookSection,
  ReasonsSection,
  SecretLettersSection,
  TimelineSection,
} from "@/components/RomanticSections";
import {
  CalendarSection,
  ForgivenessSection,
  GallerySection,
  NightSkySection,
  PuzzleSection,
  QuizSection,
  TreasureSection,
  WheelSection,
  WishTreeSection,
} from "@/components/InteractiveSections";

export default function HomePage() {
  const playerRef = useRef<MusicPlayerHandle>(null);
  const [foundHeartIds, setFoundHeartIds] = useState<number[]>([]);
  const [showHeartsModal, setShowHeartsModal] = useState(false);

  const handleFindHeart = (id: number) => {
    setFoundHeartIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === 6) {
        window.setTimeout(() => setShowHeartsModal(true), 250);
      }
      return next;
    });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <IntroSplash onEnter={() => playerRef.current?.startPlayback()} />
      <AmbientEffects />
      <MusicPlayer ref={playerRef} />
      <PuppyMascot />

      <main className="relative">
        <HiddenHearts
          foundIds={foundHeartIds}
          onFind={handleFindHeart}
          showModal={showHeartsModal}
          onCloseModal={() => setShowHeartsModal(false)}
        />

        {/* 0. Hero Banner */}
        <section className="relative z-10 flex min-h-[92vh] flex-col items-center justify-center px-5 py-20 text-center">
          <div className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 rounded-full bg-primary/15 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-16 left-1/4 h-80 w-80 rounded-full bg-accent/15 blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 flex max-w-3xl flex-col items-center"
          >
            <span className="glass mb-6 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-blush">
              <Heart className="h-4 w-4 fill-primary text-primary" />
              <span>رحلة حب من فادي</span>
            </span>

            <h1 className="font-heading mb-6 text-6xl font-bold tracking-tight md:text-8xl">
              إلى <span className="text-gradient-gold drop-glow">زينب</span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              أهلًا بكِ في عالم صغير صنعته بكل قلبي... كل زاوية فيه تحمل ذكرى،
              كل ركن يخبّئ سرًا، وكل التفاصيل تقول جملة واحدة: أحبكِ.
            </p>

            <div className="glass mb-12 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-gold">
              <Heart className="h-4 w-4 fill-primary text-primary" />
              <span>القلوب المخبأة: {foundHeartIds.length} / 6</span>
            </div>

            <a
              href="#timer"
              className="inline-flex flex-col items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
            >
              <span>انزلي لتبدأ الرحلة</span>
              <ChevronDown className="h-5 w-5 animate-bounce text-gold" />
            </a>
          </motion.div>
        </section>

        {/* 1. Love Timer */}
        <LoveTimerSection />

        {/* 2. Confession Room */}
        <ConfessionSection />

        {/* 3. Love Timeline */}
        <TimelineSection />

        {/* 4. Memory Book */}
        <MemoryBookSection />

        {/* 5. Secret Letters */}
        <SecretLettersSection />

        {/* 6. 18 Reasons */}
        <ReasonsSection />

        {/* 7. Love Quiz */}
        <QuizSection />

        {/* 8. Love Wheel */}
        <WheelSection />

        {/* 9. Broken Heart Puzzle */}
        <PuzzleSection />

        {/* 10. Night Sky */}
        <NightSkySection />

        {/* 11. Wish Tree */}
        <WishTreeSection />

        {/* 12. Love Calendar */}
        <CalendarSection />

        {/* 13. Secret Treasure Box */}
        <TreasureSection />

        {/* 14. Private Gallery */}
        <GallerySection />

        {/* 15. Forgiveness Question */}
        <ForgivenessSection />

        {/* 16. Closing Footer */}
        <footer className="relative z-10 border-t border-white/10 px-5 py-24 text-center">
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-2 font-heading text-xl leading-relaxed text-foreground/85 md:text-2xl">
              <p>يا زينب...</p>
              <p>أنتِ لست مجرد اسم،</p>
              <p>أنتِ معنى الاسم نفسه.</p>
              <p>كل ما سبق كان محاولة صغيرة</p>
              <p>لأقول لكِ شيئًا واحدًا:</p>
            </div>

            <h2 className="font-heading text-gradient-gold py-2 text-5xl font-bold md:text-6xl drop-glow">
              أحبّكِ يا زينب
            </h2>

            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              ومهما تغيّرت الأيام، سيبقى قلبي يكتب اسمكِ في كل نبضة. شكرًا
              لأنكِ وصلتِ إلى هنا... وشكرًا لأنكِ أنتِ.
            </p>

            <p className="font-heading pt-4 text-2xl font-bold text-gold">
              إلى الأبد، فادي
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
