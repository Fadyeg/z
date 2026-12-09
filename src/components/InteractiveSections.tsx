"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  CalendarHeart,
  Gift,
  Heart,
  ImagePlus,
  KeyRound,
  Mic,
  Puzzle,
  RotateCcw,
  Sparkles,
  Star,
  Trash2,
  TreeDeciduous,
  Video,
  X,
} from "lucide-react";

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-blush">
        <Sparkles className="h-3.5 w-3.5 text-gold" />
        <span>{eyebrow}</span>
      </span>
      <h2 className="font-heading text-gradient-gold mb-4 text-4xl font-bold md:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
        {subtitle}
      </p>
    </motion.div>
  );
}

/* 7. Love Quiz (#quiz) */
const QUIZ_QUESTIONS = [
  {
    q: "ما هو أكثر شيء يحبه فادي فيكِ؟",
    options: ["ضحكتكِ", "كل شيء فيكِ", "عنادكِ اللطيف"],
    correctIndex: 1,
    correctMsg: "صحيح ❤️ فادي يحب كل تفصيلة فيكِ يا زينب!",
    wrongMsg: "خطأ 😂 الإجابة الصحيحة: كل شيء فيكِ! حاولي مرة أخرى يا أجمل زينب.",
  },
  {
    q: "متى يفكر فادي بكِ؟",
    options: ["في الصباح فقط", "عند النوم", "طوال الوقت بلا توقف"],
    correctIndex: 2,
    correctMsg: "طبعًا ❤️ لا تغيبين عن باله لحظة واحدة!",
    wrongMsg: "خطأ 🙈 الحقيقة أنه يفكر بكِ طوال الوقت بلا توقف!",
  },
  {
    q: "ماذا يتمنى فادي الآن؟",
    options: ["فرصة أخرى ليثبت حبه", "أن يربح اليانصيب", "قهوة"],
    correctIndex: 0,
    correctMsg: "صحيح ❤️ كل ما يتمناه هو فرصة أخرى ليريكِ كم تستحقين.",
    wrongMsg: "خطأ 🥺 كل ما يتمناه الآن هو فرصة أخرى ليثبت حبه!",
  },
];

export function QuizSection() {
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const current = QUIZ_QUESTIONS[qIndex];
  const isCorrect = picked === current.correctIndex;

  const next = () => {
    setPicked(null);
    setQIndex((i) => (i + 1) % QUIZ_QUESTIONS.length);
  };

  const reset = () => {
    setPicked(null);
    setQIndex(0);
  };

  return (
    <section id="quiz" className="relative z-10 mx-auto max-w-4xl px-5 py-24">
      <SectionTitle
        eyebrow="اختبار الحب"
        title="كم تعرفين فادي؟"
        subtitle="أسئلة صغيرة... وإجابات تخبّئ مشاعر كبيرة. لا تقلقي، كل الإجابات تقودكِ إلى الحب."
      />

      <div className="glass-strong mx-auto max-w-2xl rounded-3xl p-8 md:p-10">
        <div className="mb-4 flex items-center justify-between text-xs font-semibold text-gold">
          <span>
            سؤال {qIndex + 1} من {QUIZ_QUESTIONS.length}
          </span>
        </div>

        <h3 className="font-heading mb-6 text-2xl font-bold text-foreground md:text-3xl">
          {current.q}
        </h3>

        <div className="space-y-3">
          {current.options.map((opt, idx) => {
            const selected = picked === idx;
            const rightOpt = idx === current.correctIndex;
            let cls = "glass hover:bg-white/12";
            if (picked !== null) {
              if (rightOpt) {
                cls = "border-gold/70 bg-gold/20 text-foreground";
              } else if (selected) {
                cls = "border-destructive/70 bg-destructive/20 text-foreground";
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => setPicked(idx)}
                className={`w-full cursor-pointer rounded-2xl border px-5 py-4 text-right text-base font-medium transition ${cls} disabled:cursor-default`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-4 rounded-2xl bg-white/5 p-5"
          >
            <p className="text-base leading-relaxed text-foreground">
              {isCorrect ? current.correctMsg : current.wrongMsg}
            </p>
            <div className="flex justify-end">
              {qIndex < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition hover:brightness-110"
                >
                  السؤال التالي
                </button>
              ) : (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-accent-foreground transition hover:brightness-110"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>من البداية</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* 8. Love Wheel (#wheel) */
const WHEEL_SEGMENTS = [
  {
    label: "ذكرى جميلة",
    color: "oklch(0.74 0.13 12)",
    messages: [
      "أتذكرين أول مرة ضحكنا فيها حتى دمعت أعيننا؟ ما زلت أبتسم كلما تذكرتها.",
      "تلك الليلة التي تحدثنا فيها حتى الفجر... كانت من أجمل ليالي عمري.",
    ],
  },
  {
    label: "سبب أحبك لأجله",
    color: "oklch(0.83 0.13 85)",
    messages: [
      "أحبكِ لأنكِ تجعلين الأشياء البسيطة تبدو كالمعجزات.",
      "أحبكِ لأن قلبكِ طيب أكثر من أي شخص قابلته.",
    ],
  },
  {
    label: "رسالة رومانسية",
    color: "oklch(0.78 0.08 30)",
    messages: [
      "لو كان الحب لغة، لما كفتني كل كلماتها لأصف ما أشعر به تجاهكِ.",
      "أنتِ المكان الذي يهدأ فيه قلبي.",
    ],
  },
  {
    label: "مفاجأة",
    color: "oklch(0.68 0.15 5)",
    messages: [
      "سرّ صغير: اسمكِ هو كلمة المرور لكل شيء جميل في حياتي ❤️",
      "مفاجأة: ابحثي عن الصندوق السري في الأسفل... كلمة السر تخصكِ وحدكِ.",
    ],
  },
  {
    label: "اقتباس جميل",
    color: "oklch(0.86 0.06 15)",
    messages: [
      "«وفي القلب أشياء لا يفهمها إلا من أحب بصدق».",
      "«أحبكِ ليس لأنني محتاج إليكِ، بل لأنكِ صرتِ جزءًا مني».",
    ],
  },
];

export function WheelSection() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{ title: string; text: string } | null>(
    null
  );

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    const chosenIdx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const segAngle = 360 / WHEEL_SEGMENTS.length; // 72
    const targetCenter = chosenIdx * segAngle + segAngle / 2;
    const extraSpins = 360 * 5;
    const currentMod = rotation % 360;
    const delta = 360 - targetCenter - currentMod;
    const nextRot = rotation + extraSpins + ((delta % 360) + 360) % 360;
    setRotation(nextRot);

    window.setTimeout(() => {
      const seg = WHEEL_SEGMENTS[chosenIdx];
      const msg =
        seg.messages[Math.floor(Math.random() * seg.messages.length)];
      setResult({ title: seg.label, text: msg });
      setSpinning(false);
    }, 3600);
  };

  const gradientStops = WHEEL_SEGMENTS.map(
    (s, i) => `${s.color} ${i * 72}deg ${(i + 1) * 72}deg`
  ).join(", ");

  return (
    <section id="wheel" className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center">
      <SectionTitle
        eyebrow="عجلة الحب"
        title="أديري العجلة"
        subtitle="كل دورة تخبّئ لكِ ذكرى أو سرًا أو رسالة... جرّبي حظكِ في الحب."
      />

      <div className="flex flex-col items-center gap-8">
        <div className="relative flex items-center justify-center">
          {/* Top golden pointer */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 drop-shadow-md"
            style={{
              width: 0,
              height: 0,
              borderLeft: "14px solid transparent",
              borderRight: "14px solid transparent",
              borderTop: "26px solid var(--gold)",
            }}
          />

          <div
            className="glow-rose relative h-[300px] w-[300px] rounded-full border-4 border-white/25 transition-transform duration-[3500ms] ease-[cubic-bezier(0.15,0.85,0.2,1)] sm:h-[320px] sm:w-[320px]"
            style={{
              background: `conic-gradient(${gradientStops})`,
              transform: `rotate(${rotation}deg)`,
            }}
          >
            {WHEEL_SEGMENTS.map((seg, i) => {
              const angle = i * 72 + 36;
              return (
                <div
                  key={seg.label}
                  className="pointer-events-none absolute top-1/2 left-1/2 origin-left text-xs font-bold text-[#2d0f17]"
                  style={{
                    width: "42%",
                    transform: `rotate(${angle - 90}deg) translate(28%, -50%)`,
                  }}
                >
                  <span className="block truncate drop-shadow-sm">
                    {seg.label}
                  </span>
                </div>
              );
            })}

            <button
              type="button"
              onClick={spin}
              disabled={spinning}
              className="glow-gold absolute top-1/2 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-white/40 bg-background font-bold text-gold transition hover:scale-105 disabled:cursor-wait"
            >
              {spinning ? "..." : "أديري"}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.text}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-strong glow-gold max-w-lg rounded-3xl p-6 text-center"
            >
              <span className="mb-2 inline-block text-xs font-bold text-gold">
                {result.title}
              </span>
              <p className="font-heading text-xl leading-relaxed text-foreground">
                {result.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* 9. Broken Heart Puzzle (#puzzle) */
const HEART_QUADRANTS = [
  {
    id: 0,
    label: "الجزء العلوي الأيمن",
    clip: "inset(0 0 50% 50%)",
    initialOffset: { x: 110, y: -30, rotate: 18 },
  },
  {
    id: 1,
    label: "الجزء العلوي الأيسر",
    clip: "inset(0 50% 50% 0)",
    initialOffset: { x: -115, y: -25, rotate: -20 },
  },
  {
    id: 2,
    label: "الجزء السفلي الأيمن",
    clip: "inset(50% 0 0 50%)",
    initialOffset: { x: 105, y: 40, rotate: -15 },
  },
  {
    id: 3,
    label: "الجزء السفلي الأيسر",
    clip: "inset(50% 50% 0 0)",
    initialOffset: { x: -110, y: 35, rotate: 16 },
  },
];

function HeartSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className}>
      <defs>
        <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.78 0.15 12)" />
          <stop offset="100%" stopColor="oklch(0.83 0.13 85)" />
        </linearGradient>
      </defs>
      <path
        d="M110 194 C110 194 24 140 24 76 C24 44 48 24 76 24 C94 24 105 34 110 44 C115 34 126 24 144 24 C172 24 196 44 196 76 C196 140 110 194 110 194 Z"
        fill="url(#heartGrad)"
      />
    </svg>
  );
}

export function PuzzleSection() {
  const [placed, setPlaced] = useState<number[]>([]);
  const targetRef = useRef<HTMLDivElement>(null);

  const snapPiece = (id: number) => {
    setPlaced((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const allPlaced = placed.length === 4;

  return (
    <section id="puzzle" className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center">
      <SectionTitle
        eyebrow="لغز القلب المكسور"
        title="أعيدي القلب كما كان"
        subtitle="اسحبي كل قطعة إلى مكانها (أو اضغطي عليها)... وشاهدي القلب يكتمل من جديد."
      />

      <div className="glass-strong mx-auto flex max-w-2xl flex-col items-center rounded-3xl p-8 md:p-12">
        <div
          ref={targetRef}
          className="relative flex h-[260px] w-full max-w-[440px] items-center justify-center overflow-visible"
        >
          {/* Target faint outline */}
          <div className="pointer-events-none relative h-[220px] w-[220px] opacity-15">
            <HeartSvg className="h-full w-full" />
          </div>

          {/* Quadrant pieces */}
          {HEART_QUADRANTS.map((q) => {
            const isPlaced = placed.includes(q.id);
            return (
              <motion.div
                key={q.id}
                drag={!isPlaced}
                dragMomentum={false}
                onDragEnd={(_, info) => {
                  const target = targetRef.current?.getBoundingClientRect();
                  if (!target) return;
                  const cx = target.left + target.width / 2;
                  const cy = target.top + target.height / 2;
                  const dist = Math.hypot(info.point.x - cx, info.point.y - cy);
                  if (dist < 130) {
                    snapPiece(q.id);
                  }
                }}
                onClick={() => snapPiece(q.id)}
                animate={
                  isPlaced
                    ? { x: 0, y: 0, rotate: 0, scale: 1 }
                    : {
                        x: q.initialOffset.x,
                        y: q.initialOffset.y,
                        rotate: q.initialOffset.rotate,
                      }
                }
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className={`absolute h-[220px] w-[220px] ${
                  isPlaced
                    ? "pointer-events-none drop-glow"
                    : "cursor-grab active:cursor-grabbing hover:brightness-110"
                }`}
                style={{ clipPath: q.clip }}
                title={isPlaced ? "" : "اسحبي أو اضغطي لإرجاع القطعة"}
              >
                <HeartSvg className="h-full w-full" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          {allPlaced ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-3"
            >
              <p className="font-heading text-gradient-gold text-2xl font-bold">
                اكتمل القلب بفضلكِ يا زينب ❤️
              </p>
              <button
                type="button"
                onClick={() => setPlaced([])}
                className="glass inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <Puzzle className="h-3.5 w-3.5" />
                <span>إعادة اللغز</span>
              </button>
            </motion.div>
          ) : (
            <p className="text-sm text-muted-foreground">
              القطع المكتملة: {placed.length} / 4
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* 10. Night Sky Section */
const NIGHT_STARS = [
  {
    type: "ذكرى",
    text: "أتذكرين كيف كنا نخطط للسفر معًا ونرسم الخرائط في خيالنا؟",
    top: "18%",
    left: "18%",
  },
  {
    type: "حلم",
    text: "أحلم بأن نقف معًا تحت سماء مليئة بالنجوم، ونعد بعضها واحدة واحدة.",
    top: "26%",
    left: "76%",
  },
  {
    type: "رسالة",
    text: "كل نجمة هنا تحمل دعوة بأن تكوني سعيدة، حتى لو لم أكن بجانبكِ.",
    top: "44%",
    left: "34%",
  },
  {
    type: "ذكرى",
    text: "تلك الليلة التي أرسلتِ لي فيها صورة القمر... احتفظت بها حتى الآن.",
    top: "38%",
    left: "60%",
  },
  {
    type: "حلم",
    text: "أحلم بصباحات نشرب فيها القهوة معًا بلا عجلة من أمرنا.",
    top: "64%",
    left: "20%",
  },
  {
    type: "رسالة",
    text: "مهما ابتعدت النجوم، تبقى السماء واحدة... وكذلك قلبي تجاهكِ.",
    top: "72%",
    left: "52%",
  },
  {
    type: "حلم",
    text: "أحلم بأن أكون السبب في ابتسامتكِ كل صباح.",
    top: "60%",
    left: "82%",
  },
];

export function NightSkySection() {
  const [activeStar, setActiveStar] = useState<
    (typeof NIGHT_STARS)[number] | null
  >(null);

  return (
    <section
      className="relative z-10 my-12 py-24"
      style={{
        background:
          "radial-gradient(ellipse at top, oklch(0.24 0.05 280), oklch(0.16 0.04 5))",
      }}
    >
      <div className="mx-auto max-w-5xl px-5">
        <SectionTitle
          eyebrow="سماء النجوم"
          title="اضغطي على النجوم"
          subtitle="كل نجمة تخبّئ ذكرى أو حلمًا أو رسالة... اكتشفيها واحدة تلو الأخرى."
        />

        <div className="glass relative mx-auto h-80 max-w-4xl overflow-hidden rounded-3xl sm:h-96">
          {NIGHT_STARS.map((star, idx) => (
            <motion.button
              key={idx}
              type="button"
              aria-label={`نجمة ${star.type}`}
              onClick={() => setActiveStar(star)}
              whileHover={{ scale: 1.35 }}
              whileTap={{ scale: 0.9 }}
              className="animate-twinkle absolute cursor-pointer rounded-full p-2 text-gold"
              style={{
                top: star.top,
                left: star.left,
                animationDuration: `${2.2 + (idx % 3) * 0.6}s`,
              }}
            >
              <Star className="h-7 w-7 fill-gold drop-shadow-[0_0_12px_rgba(238,192,91,0.9)]" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeStar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStar(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong glow-gold relative w-full max-w-md rounded-3xl p-8 text-center"
            >
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setActiveStar(null)}
                className="absolute top-4 left-4 cursor-pointer rounded-full p-1.5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="mb-3 inline-block rounded-full bg-gold/20 px-4 py-1 text-xs font-bold text-gold">
                {activeStar.type}
              </span>
              <p className="font-heading text-2xl leading-relaxed text-foreground">
                {activeStar.text}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* 11. Wish Tree (#wishes) */
const WISHES = [
  "أتمنى أن نسافر معًا إلى مكان لم نزره من قبل.",
  "أتمنى أن نبني بيتًا صغيرًا مليئًا بالضحك.",
  "أتمنى أن أكون أول من يراكِ كل صباح.",
  "أتمنى أن نكبر معًا ونظل نتمسك بأيدي بعضنا.",
  "أتمنى أن أمسح كل دمعة أحزنتكِ، وأن أكون سبب فرحكِ.",
  "أتمنى أن نحتفل بمئة ذكرى جديدة معًا.",
];

export function WishTreeSection() {
  const [selectedWish, setSelectedWish] = useState<number | null>(null);

  const leafCoords = [
    { top: "18%", left: "48%" },
    { top: "28%", left: "30%" },
    { top: "29%", left: "66%" },
    { top: "43%", left: "22%" },
    { top: "44%", left: "50%" },
    { top: "42%", left: "75%" },
  ];

  return (
    <section id="wishes" className="relative z-10 mx-auto max-w-5xl px-5 py-24 text-center">
      <SectionTitle
        eyebrow="شجرة الأمنيات"
        title="شجرة أحلامنا"
        subtitle="كل ورقة على هذه الشجرة تحمل أمنية للمستقبل... اقطفيها واقرئيها."
      />

      <div className="glass-strong mx-auto max-w-3xl rounded-3xl p-8">
        <div className="relative mx-auto h-80 max-w-md sm:h-96">
          {/* Illustrated Tree SVG */}
          <svg
            viewBox="0 0 320 300"
            className="h-full w-full drop-shadow-[0_0_24px_rgba(240,134,149,0.2)]"
          >
            <path
              d="M150 280 Q152 210 145 170 Q130 140 105 120 M165 280 Q164 210 172 170 Q190 140 215 118 M158 280 L158 145"
              stroke="#8c584c"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="160"
              cy="110"
              rx="115"
              ry="82"
              fill="rgba(240, 134, 149, 0.16)"
              stroke="rgba(238, 192, 91, 0.3)"
              strokeWidth="1.5"
            />
          </svg>

          {WISHES.map((_, idx) => {
            const active = selectedWish === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => setSelectedWish(idx)}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg transition ${
                  active
                    ? "glow-gold bg-gold text-accent-foreground"
                    : "glass-strong text-blush hover:bg-primary hover:text-white"
                }`}
                style={leafCoords[idx]}
              >
                <span className="inline-flex items-center gap-1">
                  <TreeDeciduous className="h-3.5 w-3.5" />
                  <span>أمنية {idx + 1}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {selectedWish !== null && (
            <motion.div
              key={selectedWish}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-4 rounded-2xl bg-primary/15 p-5"
            >
              <p className="font-heading text-xl text-foreground">
                {WISHES[selectedWish]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* 12. Love Calendar (#calendar) */
const CALENDAR_DAYS = [
  {
    day: "السبت",
    msg: "في كل سبت أتمنى لو نبدأ عطلتنا معًا، نتكاسل ونضحك بلا سبب.",
  },
  {
    day: "الأحد",
    msg: "الأحد يذكّرني ببداياتنا، وكيف كان كل شيء جديدًا وجميلًا معكِ.",
  },
  {
    day: "الاثنين",
    msg: "حتى الاثنين الثقيل يصبح خفيفًا حين تكونين أول رسالة في يومي.",
  },
  {
    day: "الثلاثاء",
    msg: "في الثلاثاء أتذكّر وعودنا الصغيرة التي ما زلت أحتفظ بها كلها.",
  },
  {
    day: "الأربعاء",
    msg: "منتصف الأسبوع... ومنتصف قلبي محجوز لكِ منذ أول يوم.",
  },
  {
    day: "الخميس",
    msg: "الخميس مساءً كان وقتنا المفضل، أتذكرين سهراتنا الطويلة؟",
  },
  {
    day: "الجمعة",
    msg: "في كل جمعة أدعو الله أن يجمعني بكِ من جديد، بقلب صافٍ وحبٍّ أكبر.",
  },
];

export function CalendarSection() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section id="calendar" className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center">
      <SectionTitle
        eyebrow="تقويم الحب"
        title="رسالة لكل يوم"
        subtitle="لكل يوم من أيام أسبوعكِ كلمة صغيرة مني... اختاري يومكِ."
      />

      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {CALENDAR_DAYS.map((d, idx) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setActiveDay(idx)}
            className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition ${
              activeDay === idx
                ? "glow-rose bg-primary text-primary-foreground"
                : "glass text-foreground/85 hover:bg-white/12"
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass-strong mx-auto max-w-2xl rounded-3xl p-8"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-gold">
            <CalendarHeart className="h-4 w-4" />
            <span>{CALENDAR_DAYS[activeDay].day}</span>
          </div>
          <p className="font-heading text-2xl leading-relaxed text-foreground">
            {CALENDAR_DAYS[activeDay].msg}
          </p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* 13. Secret Treasure Box (#treasure) */
export function TreasureSection() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === "زينب") {
      setUnlocked(true);
      setError("");
    } else {
      setError("ليست هي... لكنني أعرف أنكِ تعرفين الإجابة 😉");
    }
  };

  return (
    <section id="treasure" className="relative z-10 mx-auto max-w-3xl px-5 py-24 text-center">
      <SectionTitle
        eyebrow="الصندوق السري"
        title="كنز مخبأ لكِ وحدكِ"
        subtitle="هناك مفاجأة في الداخل... لكنها لا تُفتح إلا بكلمة سرّ واحدة."
      />

      {!unlocked ? (
        <form
          onSubmit={handleUnlock}
          className="glass-strong mx-auto max-w-lg space-y-5 rounded-3xl p-8"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-gold">
            <KeyRound className="h-7 w-7" />
          </div>
          <p className="text-sm font-medium text-blush">
            تلميح: اكتبي اسم أجمل بنت في الدنيا
          </p>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="اكتبي كلمة السر هنا..."
            className="w-full rounded-2xl border border-white/20 bg-white/5 px-5 py-3.5 text-center text-base text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none"
          />
          {error && <p className="text-sm text-primary">{error}</p>}
          <button
            type="submit"
            className="glow-gold w-full cursor-pointer rounded-full bg-gold px-6 py-3.5 text-base font-bold text-accent-foreground transition hover:brightness-110"
          >
            افتحي الصندوق
          </button>
        </form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong glow-gold mx-auto max-w-xl rounded-3xl p-9"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/25 text-gold">
            <Gift className="h-8 w-8" />
          </div>
          <h3 className="font-heading text-gradient-gold mb-4 text-3xl font-bold">
            فُتح الكنز يا زينب
          </h3>
          <p className="font-heading text-xl leading-relaxed text-foreground/95">
            المفاجأة الحقيقية ليست داخل الصندوق... المفاجأة هي أنكِ، بعد كل شيء،
            ما زلتِ أغلى ما أملك. أنتِ كنزي الذي لا يُقدّر بثمن، وكل ما أتمناه
            أن أحافظ عليكِ بقية حياتي.
          </p>
          <p className="mt-5 text-2xl font-bold text-primary">أحبكِ ❤️</p>
        </motion.div>
      )}
    </section>
  );
}

/* 14. Private Gallery (#gallery) */
interface MemoryMedia {
  id: string;
  type: "image" | "audio" | "video";
  url: string;
  name: string;
}

export function GallerySection() {
  const [items, setItems] = useState<MemoryMedia[]>([]);

  const handleFiles = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: MemoryMedia["type"]
  ) => {
    const files = e.target.files;
    if (!files) return;
    const next: MemoryMedia[] = Array.from(files).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      type,
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    setItems((prev) => [...prev, ...next]);
    e.target.value = "";
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section id="gallery" className="relative z-10 mx-auto max-w-5xl px-5 py-24 text-center">
      <SectionTitle
        eyebrow="ذكرياتنا بالصوت والصورة"
        title="ألبومنا الخاص"
        subtitle="هذا المكان لكِ يا زينب... أضيفي صورنا، رسائلنا الصوتية، ومقاطعنا لنحفظها معًا."
      />

      <div className="mb-10 flex flex-wrap justify-center gap-4">
        <label className="glass inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white/15">
          <ImagePlus className="h-4 w-4 text-primary" />
          <span>أضيفي صورة</span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => handleFiles(e, "image")}
          />
        </label>

        <label className="glass inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white/15">
          <Mic className="h-4 w-4 text-gold" />
          <span>أضيفي رسالة صوتية</span>
          <input
            type="file"
            accept="audio/*"
            multiple
            className="sr-only"
            onChange={(e) => handleFiles(e, "audio")}
          />
        </label>

        <label className="glass inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white/15">
          <Video className="h-4 w-4 text-blush" />
          <span>أضيفي فيديو</span>
          <input
            type="file"
            accept="video/*"
            multiple
            className="sr-only"
            onChange={(e) => handleFiles(e, "video")}
          />
        </label>
      </div>

      {items.length === 0 ? (
        <div className="glass mx-auto max-w-xl rounded-3xl p-10 text-muted-foreground">
          لا توجد ذكريات بعد... ابدئي بإضافة أول لحظة جميلة.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="glass-strong relative overflow-hidden rounded-3xl p-4"
            >
              <button
                type="button"
                aria-label="حذف"
                onClick={() => remove(item.id)}
                className="absolute top-3 left-3 z-10 cursor-pointer rounded-full bg-black/50 p-1.5 text-white hover:bg-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              {item.type === "image" && (
                <img
                  src={item.url}
                  alt={item.name}
                  className="h-56 w-full rounded-2xl object-cover"
                />
              )}
              {item.type === "audio" && (
                <div className="flex h-36 flex-col items-center justify-center gap-3">
                  <Mic className="h-8 w-8 text-gold" />
                  <audio controls src={item.url} className="w-full" />
                </div>
              )}
              {item.type === "video" && (
                <video
                  controls
                  src={item.url}
                  className="h-56 w-full rounded-2xl object-cover"
                />
              )}
              <p className="mt-2 truncate text-xs text-muted-foreground">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* 15. Forgiveness Question (#forgiveness) */
const NO_LABELS = [
  "لا",
  "هل أنتِ متأكدة؟",
  "فكّري مرة أخرى",
  "فادي سيحزن كثيرًا",
  "حتى الجرو حزن الآن",
  "أعطيني فرصة أخيرة",
  "قلبي بين يديكِ",
  "أرجوكِ يا زينب",
];

export function ForgivenessSection() {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [forgiven, setForgiven] = useState(false);

  const dodgeNo = () => {
    setNoAttempts((c) => c + 1);
    setNoOffset({
      x: (Math.random() - 0.5) * 280,
      y: (Math.random() - 0.5) * 160,
    });
  };

  const acceptForgiveness = () => {
    setForgiven(true);
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#f08695", "#eec05b", "#f6c2c4", "#ffffff"],
    });
  };

  const yesScale = Math.min(2.6, 1 + noAttempts * 0.18);
  const noLabel = NO_LABELS[Math.min(noAttempts, NO_LABELS.length - 1)];

  return (
    <section
      id="forgiveness"
      className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center"
    >
      <SectionTitle
        eyebrow="اللحظة الأهم"
        title="هل تسامحين فادي؟"
        subtitle="لا توجد إجابة خاطئة... لكن هناك إجابة يتمناها قلبه."
      />

      <div className="glass-strong glow-rose mx-auto max-w-2xl overflow-hidden rounded-3xl p-10 md:p-14">
        {!forgiven ? (
          <div className="flex flex-col items-center gap-8">
            <Heart className="h-14 w-14 fill-primary text-primary drop-glow" />

            <div className="flex min-h-[110px] flex-wrap items-center justify-center gap-6">
              <motion.button
                type="button"
                onClick={acceptForgiveness}
                animate={{ scale: yesScale }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="glow-rose z-10 cursor-pointer rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground transition hover:brightness-110"
              >
                نعم، سامحته
              </motion.button>

              <button
                type="button"
                onMouseEnter={dodgeNo}
                onClick={dodgeNo}
                className="glass cursor-pointer rounded-full px-7 py-3.5 text-base font-medium text-muted-foreground transition-transform duration-200 hover:text-foreground"
                style={{
                  transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
                }}
              >
                {noLabel}
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-5"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
            >
              <Heart className="h-24 w-24 fill-primary text-primary drop-glow" />
            </motion.div>
            <h3 className="font-heading text-gradient-gold text-3xl font-bold md:text-4xl">
              شكرًا لكِ يا زينب... جعلتِ فادي أسعد إنسان في العالم
            </h3>
          </motion.div>
        )}
      </div>
    </section>
  );
}
