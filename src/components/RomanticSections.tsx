"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Mail,
  Sparkles,
  Star,
  Sunrise,
  X,
} from "lucide-react";

function SectionHeader({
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

/* 1. Love Counter (#timer) - First meeting: 1-10-2024 */
const FIRST_MEETING_DATE = new Date("2024-10-01T00:00:00");

export function LoveTimerSection() {
  const [elapsed, setElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const totalSeconds = Math.max(
        0,
        Math.floor((Date.now() - FIRST_MEETING_DATE.getTime()) / 1000)
      );
      setElapsed({
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: "يوم", value: elapsed.days },
    { label: "ساعة", value: elapsed.hours },
    { label: "دقيقة", value: elapsed.minutes },
    { label: "ثانية", value: elapsed.seconds },
  ];

  return (
    <section id="timer" className="relative z-10 mx-auto max-w-5xl px-5 py-24">
      <SectionHeader
        eyebrow="منذ أول لحظة"
        title="عدّاد حبنا"
        subtitle="كل ثانية مرت معكِ كانت هدية... وما زال القلب يعدّها واحدة تلو الأخرى."
      />

      <div className="mb-8 text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-gold">
          <Heart className="h-4 w-4 fill-primary text-primary" />
          <span>منذ أول لقاء: 1 أكتوبر 2024</span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {units.map((u, idx) => (
          <motion.div
            key={u.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="glass-strong rounded-3xl bg-primary/10 p-6 text-center shadow-lg"
          >
            <div className="text-gradient-gold font-heading text-4xl font-bold tabular-nums md:text-6xl">
              {String(u.value).padStart(2, "0")}
            </div>
            <div className="mt-2 text-sm font-medium text-muted-foreground md:text-base">
              {u.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* 2. Confession Room (#confession) */
const CONFESSION_LINES = [
  "أعترف... أنني أفتقدكِ في كل تفصيلة صغيرة.",
  "أفتقد ضحكتكِ التي كانت تنير أسوأ أيامي.",
  "أفتقد طريقتكِ في قول اسمي.",
  "أعرف أنني أخطأت، ولم أكن دائمًا كما تستحقين.",
  "لكنني تعلمت أن الحب الحقيقي يعترف، ويعتذر، ويحاول من جديد.",
  "وأنا هنا الآن... أحاول بكل ما أملك.",
  "لأنكِ ببساطة... أجمل ما حدث لي.",
];

export function ConfessionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!inView || finished) return;
    const current = CONFESSION_LINES[lineIdx];
    if (charIdx < current.length) {
      const t = window.setTimeout(() => setCharIdx((c) => c + 1), 30);
      return () => window.clearTimeout(t);
    }
    if (lineIdx < CONFESSION_LINES.length - 1) {
      const t = window.setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 420);
      return () => window.clearTimeout(t);
    } else {
      setFinished(true);
    }
  }, [inView, lineIdx, charIdx, finished]);

  return (
    <section
      id="confession"
      ref={ref}
      className="relative z-10 mx-auto max-w-4xl px-5 py-24"
    >
      <SectionHeader
        eyebrow="غرفة الاعتراف"
        title="كلمات من القلب"
        subtitle="اجلسي قليلًا... ودعي هذه الكلمات تصل إليكِ كما هي، صادقة بلا تجميل."
      />

      <div className="glass-strong glow-rose mx-auto max-w-3xl rounded-3xl p-8 md:p-12">
        <div className="space-y-4 font-heading text-xl leading-relaxed text-foreground/95 md:text-2xl">
          {CONFESSION_LINES.map((line, i) => {
            if (!inView || i > lineIdx) return null;
            const visible = i < lineIdx ? line : line.slice(0, charIdx);
            const active = i === lineIdx && !finished;
            return (
              <p key={i} className={i === CONFESSION_LINES.length - 1 ? "text-gradient-gold font-bold" : ""}>
                {visible}
                {active && (
                  <span className="mr-1 inline-block animate-pulse text-gold">|</span>
                )}
              </p>
            );
          })}
          {!inView && (
            <p className="text-muted-foreground/60">...</p>
          )}
        </div>
      </div>
    </section>
  );
}

/* 3. Love Timeline (#timeline) */
const TIMELINE_ITEMS = [
  {
    title: "أول لقاء",
    date: "1 أكتوبر 2024",
    text: "في اللحظة التي رأيتكِ فيها، عرف قلبي أن شيئًا ما قد تغيّر إلى الأبد.",
    icon: Star,
  },
  {
    title: "أول ضحكة",
    text: "ضحكتكِ الأولى أمامي... ما زلت أسمع صداها حتى اليوم.",
    icon: Sparkles,
  },
  {
    title: "أجمل لحظاتنا",
    text: "كل لحظة بسيطة معكِ تحولت إلى ذكرى أحتفظ بها كالكنز.",
    icon: Heart,
  },
  {
    title: "أحلام المستقبل",
    text: "أحلم بمستقبل نضحك فيه معًا، ونكبر معًا، ونحب بعضنا أكثر كل يوم.",
    icon: Sunrise,
  },
];

export function TimelineSection() {
  return (
    <section id="timeline" className="relative z-10 mx-auto max-w-5xl px-5 py-24">
      <SectionHeader
        eyebrow="قصتنا"
        title="الخط الزمني لحبنا"
        subtitle="من أول نظرة إلى أبعد حلم... هذه هي محطات قلبينا."
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Center gradient line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 right-5 w-0.5 bg-gradient-to-b from-primary via-accent to-primary md:right-1/2 md:translate-x-1/2"
        />

        <div className="space-y-10">
          {TIMELINE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
                className={`relative flex items-center md:justify-between ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden w-[45%] md:block" />

                {/* Node */}
                <div className="glow-rose absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white md:right-1/2 md:translate-x-1/2">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Card */}
                <div className="glass mr-14 w-full rounded-3xl p-6 md:mr-0 md:w-[45%]">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="font-heading text-gradient-gold text-2xl font-bold">
                      {item.title}
                    </h3>
                    {item.date && (
                      <span className="rounded-full bg-primary/20 px-3 py-0.5 text-xs font-semibold text-blush">
                        {item.date}
                      </span>
                    )}
                  </div>
                  <p className="leading-relaxed text-foreground/90">{item.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 4. Memory Book (#book) */
const BOOK_PAGES = [
  {
    title: "أول صورة جمعتنا",
    text: "في هذه اللحظة، عرفت أنني وجدت بيتي في عينيكِ.",
  },
  {
    title: "يوم ضحكنا حتى البكاء",
    text: "ضحكتكِ في ذلك اليوم ما زالت أجمل صوت سمعته في حياتي.",
  },
  {
    title: "رحلتنا الصغيرة",
    text: "لم يكن المكان هو الجميل... بل أنتِ من جعلتِه كذلك.",
  },
  {
    title: "لحظة هادئة بيننا",
    text: "الصمت معكِ كان أبلغ من كل كلمات العالم.",
  },
];

export function MemoryBookSection() {
  const [page, setPage] = useState(0);

  return (
    <section id="book" className="relative z-10 mx-auto max-w-5xl px-5 py-24">
      <SectionHeader
        eyebrow="كتاب الذكريات"
        title="افتحي كتابنا"
        subtitle="قلّبي الصفحات وعيشي ذكرياتنا واحدة تلو الأخرى."
      />

      <div style={{ perspective: "1800px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, rotateY: -12, scale: 0.98 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 12, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="glass-strong mx-auto grid max-w-4xl items-center gap-8 rounded-3xl p-6 md:grid-cols-2 md:p-10"
          >
            <div className="space-y-3 text-center">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-card">
                <img
                  src="/romantic-placeholder.png"
                  alt="مساحة لصورة ذكرى"
                  className="h-64 w-full object-cover md:h-72"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                ضعي صورتكما الجميلة هنا
              </p>
            </div>

            <div className="flex flex-col justify-between space-y-6 text-right">
              <div>
                <span className="mb-3 inline-block rounded-full bg-gold/15 px-3.5 py-1 text-xs font-semibold text-gold">
                  صفحة {page + 1} من {BOOK_PAGES.length}
                </span>
                <h3 className="font-heading text-gradient-gold mb-4 text-3xl font-bold">
                  {BOOK_PAGES[page].title}
                </h3>
                <p className="font-heading text-xl leading-relaxed text-foreground/95">
                  {BOOK_PAGES[page].text}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="glass inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                  <span>الصفحة السابقة</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPage((p) => Math.min(BOOK_PAGES.length - 1, p + 1))
                  }
                  disabled={page === BOOK_PAGES.length - 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>الصفحة التالية</span>
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* 5. Secret Letters (#letters) */
const LETTERS = [
  {
    title: "اقرئيني عندما تشتاقين",
    body: "إن كنتِ تقرئين هذا، فاعلمي أنني في تلك اللحظة بالذات أفكر فيكِ. اشتياقي إليكِ لا ينام، وكل زاوية في يومي تحمل اسمكِ. عودي إلى قلبي يا زينب.",
  },
  {
    title: "اقرئيني عندما تغضبين",
    body: "لكِ كل الحق أن تغضبي مني، وأنا أتقبّل غضبكِ كما أتقبّل المطر بعد جفاف. اغضبي كما تشائين، لكن لا تغلقي الباب. سأنتظر حتى يهدأ قلبكِ.",
  },
  {
    title: "اقرئيني عندما تبتسمين",
    body: "ابتسامتكِ هي أجمل ما رأت عيناي. إن كنتِ تبتسمين الآن، فاعلمي أنكِ السبب في ابتسامتي أنا أيضًا، حتى عن بُعد.",
  },
  {
    title: "اقرئيني قبل النوم",
    body: "نامي وقلبكِ مطمئن، فهناك من يدعو لكِ بالخير كل ليلة. أحلامًا سعيدة يا أغلى إنسانة، وليتني أكون أول ما يخطر ببالكِ عند الاستيقاظ.",
  },
  {
    title: "اقرئيني عندما تشكّين بي",
    body: "إن تسلل إليكِ الشك يومًا، فاقرئي هذه الكلمات: أنتِ لست خيارًا من بين خيارات، أنتِ الخيار الوحيد. قلبي لا يعرف اسمًا غير اسمكِ.",
  },
  {
    title: "اقرئيني في يوم صعب",
    body: "الأيام الصعبة تمر، تمامًا كما يمر الليل قبل الفجر. وأنا هنا، أحمل عنكِ نصف الثِقل لو سمحتِ لي. لستِ وحدكِ أبدًا.",
  },
];

export function SecretLettersSection() {
  const [selected, setSelected] = useState<(typeof LETTERS)[number] | null>(
    null
  );

  return (
    <section id="letters" className="relative z-10 mx-auto max-w-5xl px-5 py-24">
      <SectionHeader
        eyebrow="رسائل سرّية"
        title="رسائل لكل لحظة"
        subtitle="اختاري الظرف الذي يناسب شعوركِ الآن، وافتحيه لتقرئي ما كتبته لكِ."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LETTERS.map((letter, idx) => (
          <motion.button
            key={letter.title}
            type="button"
            onClick={() => setSelected(letter)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl p-7 text-center transition hover:border-primary/50 hover:bg-white/10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary transition group-hover:bg-primary group-hover:text-white">
              <Mail className="h-7 w-7" />
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground">
              {letter.title}
            </h3>
            <span className="text-xs text-muted-foreground">اضغطي لفتح الظرف</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong glow-rose relative w-full max-w-lg rounded-3xl p-8 text-right"
            >
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setSelected(null)}
                className="absolute top-4 left-4 cursor-pointer rounded-full p-1.5 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-3.5 py-1 text-xs font-semibold text-primary">
                <Mail className="h-3.5 w-3.5" />
                <span>رسالة سرّية</span>
              </div>

              <h3 className="font-heading text-gradient-gold mb-4 text-3xl font-bold">
                {selected.title}
              </h3>
              <p className="font-heading text-xl leading-relaxed text-foreground/95">
                {selected.body}
              </p>
              <p className="mt-6 text-left font-heading text-lg font-bold text-gold">
                — فادي
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* 6. 18 Reasons I Love You (#reasons) */
const REASONS = [
  "لأن ضحكتكِ تشبه أول قطرة مطر في الصيف",
  "لأنكِ تجعلين أبسط الأيام تستحق أن تُعاش",
  "لأن قلبكِ طيّب أكثر مما تتخيلين",
  "لأنكِ تفهمينني دون أن أنطق بكلمة",
  "لأن عينيكِ تحكيان قصصًا لا تنتهي",
  "لأنكِ صبورة معي حتى حين لا أستحق",
  "لأن صوتكِ يهدّئ كل ضجيج في رأسي",
  "لأنكِ تحبين بصدق نادر في هذا الزمن",
  "لأنكِ تكبرين معي بدل أن أكبر وحدي",
  "لأنكِ وطنٌ لا أحتاج فيه إلى جواز سفر",
  "لأن حضنكِ هو المكان الوحيد الذي أرتاح فيه",
  "لأنكِ تذكّرينني أن أكون أفضل نسخة من نفسي",
  "لأنكِ جميلة من الداخل قبل الخارج",
  "لأنكِ تسامحين بقلب كبير",
  "لأنكِ حلمي الذي صار حقيقة",
  "لأن اسمكِ صار جزءًا من كل دعواتي",
  "لأنكِ تجعلين الشتاء دافئًا",
  "لأنكِ أنتِ، ولا أحد سواكِ",
];

export function ReasonsSection() {
  const [revealed, setRevealed] = useState<number[]>([]);

  const toggle = (idx: number) => {
    setRevealed((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  return (
    <section id="reasons" className="relative z-10 mx-auto max-w-6xl px-5 py-24">
      <SectionHeader
        eyebrow="أسباب حبّي لكِ"
        title="كل بطاقة سبب"
        subtitle="اضغطي على كل بطاقة لتكشفي سببًا جديدًا من أسباب حبّي لكِ. اكشفيها كلها."
      />

      <div className="mb-8 text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-gold">
          <Heart className="h-4 w-4 fill-primary text-primary" />
          <span>
            كشفتِ {revealed.length} من {REASONS.length}
          </span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map((reason, idx) => {
          const isOpen = revealed.includes(idx);
          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => toggle(idx)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`min-h-[120px] cursor-pointer rounded-2xl p-5 text-center transition-all duration-300 ${
                isOpen
                  ? "glass-strong border-primary/50 bg-primary/15"
                  : "glass hover:border-gold/40 hover:bg-white/10"
              }`}
            >
              {isOpen ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center gap-2"
                >
                  <span className="text-xs font-bold text-gold">
                    سبب #{idx + 1}
                  </span>
                  <p className="font-heading text-lg leading-relaxed text-foreground">
                    {reason}
                  </p>
                </motion.div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <Heart className="h-6 w-6 text-primary/75" />
                  <span className="text-sm font-semibold text-blush">
                    اكشفيني
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
