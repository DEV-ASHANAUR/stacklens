"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

type Props = {
  topicId: string;
  idea: string;
};

const STEPS = 4;

export function VisualStage({ topicId, idea }: Props) {
  const t = useTranslations("learn");
  const locale = useLocale() as Locale;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);
  const isAnimating = playing && !hoverPaused;

  useEffect(() => {
    setStep(0);
    setPlaying(true);
  }, [topicId]);

  useEffect(() => {
    if (!isAnimating) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % STEPS);
    }, 1800);
    return () => window.clearInterval(id);
  }, [isAnimating]);

  function goTo(next: number) {
    setPlaying(false);
    setStep(((next % STEPS) + STEPS) % STEPS);
  }

  return (
    <section className="glass-panel overflow-hidden rounded-[1.5rem]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lens-deep">
            {t("visualFlow")}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{idea}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-lens-soft px-3 py-1 text-[11px] font-semibold text-lens-deep">
            {t("hoverPause")}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink"
          >
            {playing && !hoverPaused ? t("pause") : t("play")}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink"
          >
            {t("reset")}
          </button>
        </div>
      </div>

      <div
        className="relative min-h-[280px] bg-gradient-to-br from-white via-lens-soft/30 to-amber-soft/40 p-6"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        {hoverPaused && (
          <span className="absolute right-4 top-4 z-10 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-semibold text-white">
            {t("pause")}
          </span>
        )}

        <div className="flex items-stretch gap-2 sm:gap-3">
          <NavSide label={t("prevStep")} onClick={() => goTo(step - 1)} dir="prev" />
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${topicId}-${step}`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35 }}
              >
                <TopicScene topicId={topicId} step={step} locale={locale} />
              </motion.div>
            </AnimatePresence>
          </div>
          <NavSide label={t("nextStep")} onClick={() => goTo(step + 1)} dir="next" />
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-ink sm:hidden"
          >
            ← {t("prevStep")}
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: STEPS }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${t("step")} ${i + 1}`}
                aria-current={i === step}
                onClick={() => goTo(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  i === step ? "w-8 bg-lens" : "w-2.5 bg-line hover:bg-lens/50",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(step + 1)}
            className="rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-ink sm:hidden"
          >
            {t("nextStep")} →
          </button>
        </div>

        <p className="mt-3 text-center text-xs font-medium text-ink-muted">
          {t("step")} {step + 1}/{STEPS}
        </p>
      </div>
    </section>
  );
}

function NavSide({
  label,
  onClick,
  dir,
}: {
  label: string;
  onClick: () => void;
  dir: "prev" | "next";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="hidden shrink-0 self-center rounded-2xl border border-line bg-white px-3 py-8 text-sm font-bold text-ink shadow-sm transition hover:border-lens/40 hover:bg-lens-soft sm:block"
    >
      {dir === "prev" ? "←" : "→"}
      <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
        {label}
      </span>
    </button>
  );
}

function say(locale: Locale, bn: string, en: string) {
  return locale === "bn" ? bn : en;
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="mx-auto mt-5 max-w-md rounded-2xl border border-amber/25 bg-amber-soft/70 px-4 py-3 text-center text-sm font-medium leading-relaxed text-ink">
      {children}
    </p>
  );
}

function Pill({
  active,
  icon,
  title,
  note,
}: {
  active: boolean;
  icon: string;
  title: string;
  note: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-3 py-3 text-center transition-all",
        active
          ? "scale-105 border-lens bg-lens text-white shadow-lg shadow-lens/20"
          : "border-line bg-white text-ink-muted",
      )}
    >
      <div className="text-xl">{icon}</div>
      <p className="mt-1 text-xs font-bold">{title}</p>
      <p className={cn("mt-0.5 text-[10px]", active ? "text-white/85" : "text-ink-muted")}>
        {note}
      </p>
    </div>
  );
}

function TopicScene({
  topicId,
  step,
  locale,
}: {
  topicId: string;
  step: number;
  locale: Locale;
}) {
  switch (topicId) {
    case "introduction":
      return <IntroScene step={step} locale={locale} />;
    case "how-js-works":
      return <HowJsWorksScene step={step} locale={locale} />;
    case "variables":
      return <VariablesScene step={step} locale={locale} />;
    case "data-types":
      return <DataTypesScene step={step} locale={locale} />;
    case "operators":
      return <OperatorsScene step={step} locale={locale} />;
    case "type-conversion":
      return <TypeConversionScene step={step} locale={locale} />;
    case "truthy-falsy":
      return <TruthyFalsyScene step={step} locale={locale} />;
    case "conditionals":
      return <ConditionalsScene step={step} locale={locale} />;
    case "switch-statements":
      return <SwitchScene step={step} locale={locale} />;
    case "loops":
      return <LoopsScene step={step} locale={locale} />;
    case "what-is-docker":
      return <DockerWhatIsScene step={step} locale={locale} />;
    case "problems-docker-solves":
      return <DockerProblemsScene step={step} locale={locale} />;
    case "vms-vs-containers":
      return <DockerVmVsContainerScene step={step} locale={locale} />;
    case "images-vs-containers":
      return <DockerImageVsContainerScene step={step} locale={locale} />;
    case "docker-architecture":
      return <DockerArchScene step={step} locale={locale} />;
    case "client-and-daemon":
      return <DockerClientDaemonScene step={step} locale={locale} />;
    case "docker-engine":
      return <DockerEngineScene step={step} locale={locale} />;
    case "docker-desktop":
      return <DockerDesktopScene step={step} locale={locale} />;
    case "docker-hub-registries":
      return <DockerRegistryScene step={step} locale={locale} />;
    case "container-lifecycle":
      return <DockerLifecycleScene step={step} locale={locale} />;
    default:
      return (
        <Caption>
          {say(locale, "এই টপিকের ভিজ্যুয়াল শীঘ্রই আসছে।", "Visual for this topic coming soon.")}
        </Caption>
      );
  }
}

function IntroScene({ step, locale }: { step: number; locale: Locale }) {
  const layers = [
    { icon: "📄", title: "HTML", note: say(locale, "কাপের গঠন", "the cup shape") },
    { icon: "🎨", title: "CSS", note: say(locale, "রং-সাজসজ্জা", "look & style") },
    { icon: "⚡", title: "JavaScript", note: say(locale, "হাতের কাজ", "the moving hand") },
    { icon: "✨", title: say(locale, "ইন্টারঅ্যাকটিভ", "Interactive"), note: say(locale, "পেজ জীবন্ত!", "page feels alive!") },
  ];
  const captions = [
    say(locale, "HTML = চায়ের কাপ। খালি কাপ শুধু দাঁড়িয়ে থাকে।", "HTML = the cup. Alone it just sits there."),
    say(locale, "CSS = রং ও সাজ। সুন্দর, কিন্তু এখনো নড়ে না।", "CSS = paint & polish. Pretty, still frozen."),
    say(locale, "JavaScript = হাত! ঢালে, নাড়ে, সাড়া দেয়।", "JavaScript = the hand! Pours, stirs, reacts."),
    say(locale, "তিনের মিলে ওয়েব জীবন্ত — এটাই StackLens শেখায়।", "All three together = living web. That’s StackLens."),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {layers.map((item, i) => (
          <div key={item.title} className="flex items-center gap-2">
            <Pill active={i <= step} {...item} />
            {i < layers.length - 1 && (
              <span className={cn("font-bold", i < step ? "text-lens" : "text-line")}>→</span>
            )}
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function HowJsWorksScene({ step, locale }: { step: number; locale: Locale }) {
  const nodes = [
    { icon: "🧭", title: say(locale, "ওয়েটার", "Waiter"), note: "Browser" },
    { icon: "📜", title: say(locale, "মেনু পড়া", "Read menu"), note: "Parse HTML" },
    { icon: "👨‍🍳", title: say(locale, "শেফ", "Chef"), note: "JS Engine" },
    { icon: "🍽️", title: say(locale, "টেবিল", "Table"), note: "Screen" },
  ];
  const captions = [
    say(locale, "অর্ডার এসেছে! ব্রাউজার ওয়েটার দৌড়ায়।", "Order in! Browser-waiter sprints."),
    say(locale, "HTML মেনু পড়ে DOM গাছ বানায়।", "Reads the HTML menu → builds the DOM tree."),
    say(locale, "JS শেফ কোড সিদ্ধ করে — ভ্যারিয়েবল, ফাংশন, ইভেন্ট।", "JS chef cooks code — vars, functions, events."),
    say(locale, "গরম রেজাল্ট স্ক্রিন-টেবিলে পরিবেশন!", "Hot result served on the screen-table!"),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {nodes.map((item, i) => (
          <div key={item.title} className="flex items-center gap-2">
            <Pill active={i <= step} {...item} />
            {i < nodes.length - 1 && (
              <span className={cn("font-bold", i < step ? "text-lens" : "text-line")}>→</span>
            )}
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function VariablesScene({ step, locale }: { step: number; locale: Locale }) {
  const cards = [
    { icon: "🕳️", title: "var", note: say(locale, "ফুটো ব্যাগ — লিক করে", "leaky bag — spills") },
    { icon: "🍱", title: "let", note: say(locale, "লাঞ্চবক্স — বদলানো যায়", "lunchbox — can swap") },
    { icon: "🔒", title: "const", note: say(locale, "লক লেবেল — নাম আটকা", "locked chest — fixed label") },
    { icon: "✅", title: say(locale, "সহজ নিয়ম", "Modern rule"), note: say(locale, "const → let → var বাদ", "const → let → avoid var") },
  ];
  return (
    <div>
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <div
            key={card.title}
            className={cn(
              "rounded-2xl border p-4 transition-all",
              i === step ? "border-lens bg-white shadow-lg scale-[1.02]" : "border-line bg-white/60 opacity-70",
            )}
          >
            <div className="text-2xl">{card.icon}</div>
            <p className="font-display mt-1 text-xl font-bold text-ink">{card.title}</p>
            <p className="mt-1 text-sm text-ink-muted">{card.note}</p>
          </div>
        ))}
      </div>
      <Caption>
        {say(locale, "আজকের স্টার: ", "Today’s star: ")}
        <strong>{cards[step].title}</strong> — {cards[step].note}
      </Caption>
    </div>
  );
}

function DataTypesScene({ step, locale }: { step: number; locale: Locale }) {
  const frames = [
    {
      left: { icon: "🔢", title: "10", note: "primitive" },
      right: { icon: "🔢", title: "10", note: say(locale, "আলাদা কপি", "separate copy") },
      caption: say(locale, "নাম্বার কপি = ফটোকপি। একটা বদলালে অন্যটা থাকে।", "Number copy = photocopy. Change one, the other stays."),
    },
    {
      left: { icon: "📄", title: "{ name }", note: "object A" },
      right: { icon: "👉", title: "ref", note: say(locale, "একই ডক", "same doc") },
      caption: say(locale, "অবজেক্ট অ্যাসাইন = গুগল ডক শেয়ার। দুজনেই এডিট করে!", "Object assign = shared Google Doc. Both edit the same!"),
    },
    {
      left: { icon: "📦", title: "[1,2]", note: "array" },
      right: { icon: "📦", title: "[...]", note: say(locale, "স্প্রেড কপি", "spread copy") },
      caption: say(locale, "সত্যি আলাদা অ্যারে চাইলে [...arr] বা slice।", "Want a real separate array? Use [...arr] or slice."),
    },
    {
      left: { icon: "❓", title: "null", note: "typeof?" },
      right: { icon: "🤪", title: '"object"', note: "quirk!" },
      caption: say(locale, "typeof null === \"object\" — পুরনো ভাইরাল বাগ, মনে রাখো!", "typeof null === \"object\" — classic quirk, remember it!"),
    },
  ];
  const frame = frames[step];
  return (
    <div>
      <div className="flex items-center justify-center gap-4">
        <Pill active icon={frame.left.icon} title={frame.left.title} note={frame.left.note} />
        <span className="text-2xl font-bold text-lens">⇄</span>
        <Pill active={step > 0} icon={frame.right.icon} title={frame.right.title} note={frame.right.note} />
      </div>
      <Caption>{frame.caption}</Caption>
    </div>
  );
}

function OperatorsScene({ step, locale }: { step: number; locale: Locale }) {
  const cards = [
    { icon: "➕", title: "5 + 2", note: say(locale, "হিসাব", "arithmetic") },
    { icon: "⚖️", title: "===", note: say(locale, "একদম একই?", "strict compare") },
    { icon: "🧠", title: "&& ||", note: say(locale, "শর্ত জোড়া", "logic guards") },
    { icon: "🏷️", title: "a ? b : c", note: say(locale, "ছোট if", "ternary label") },
  ];
  const captions = [
    say(locale, "ক্যালকুলেটর: যোগ-বিয়োগ-গুণ-ভাগ।", "Calculator mode: add, subtract, multiply, divide."),
    say(locale, "=== জিজ্ঞেস করে ‘একদম একই তো?’", "Judge mode: === asks ‘exactly the same?’"),
    say(locale, "&& = দুটোই লাগে। || = একটা হলেই চলে।", "Guards: && needs both, || needs one."),
    say(locale, "ছোট সিদ্ধান্ত? ternary। বড় হলে if/else।", "Tiny choice? Ternary. Big logic? if/else."),
  ];
  return (
    <div>
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <div
            key={card.title}
            className={cn(
              "rounded-2xl border p-4 text-center transition-all",
              i === step ? "border-lens bg-white shadow-lg" : "border-line bg-white/60 opacity-70",
            )}
          >
            <div className="text-2xl">{card.icon}</div>
            <p className="mt-1 font-mono text-lg font-bold text-ink">{card.title}</p>
            <p className="mt-1 text-sm text-ink-muted">{card.note}</p>
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function TypeConversionScene({ step, locale }: { step: number; locale: Locale }) {
  const values = [
    { icon: "🧾", text: '"10"', note: say(locale, "স্লিপ", "slip") },
    { icon: "🧾", text: '"5"', note: say(locale, "স্লিপ", "slip") },
    { icon: "🪄", text: "Number()", note: say(locale, "জাদু", "magic") },
    { icon: "🪙", text: "15", note: say(locale, "টাকা", "coins") },
  ];
  const captions = [
    say(locale, "‘১০’ লেখা কাগজ — এখনো টাকা নয়!", "Paper saying ‘10’ — not money yet!"),
    say(locale, "আরেক স্লিপ ‘৫’… জোড়ালে ‘১০৫’ 😱", "Another ‘5’… glue them → ‘105’ 😱"),
    say(locale, "Number() চাপো — স্লিপ হয়ে যায় সংখ্যা!", "Hit Number() — slips become numbers!"),
    say(locale, "১০ + ৫ = ১৫। দোকানদার খুশি!", "10 + 5 = 15. Shopkeeper happy!"),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {values.map((value, i) => (
          <div key={value.text} className="flex items-center gap-2">
            <Pill active={i === step || i < step} {...{ icon: value.icon, title: value.text, note: value.note }} />
            {i < values.length - 1 && (
              <span className={cn("font-bold", i < step ? "text-lens" : "text-line")}>→</span>
            )}
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function TruthyFalsyScene({ step, locale }: { step: number; locale: Locale }) {
  const items = [
    {
      icon: "🚫",
      title: "falsy",
      note: '0, "", null…',
      caption: say(locale, "ফ্রিজ খালি: 0, \"\", null, undefined, NaN, false — কিছু নেই!", "Empty fridge: 0, \"\", null, undefined, NaN, false — nothing there!"),
    },
    {
      icon: "✅",
      title: "truthy",
      note: say(locale, "বাকি সব", "everything else"),
      caption: say(locale, "কিছু থাকলেই truthy — \"0\", 1, \"hi\", { }…", "If it feels like something → truthy — \"0\", 1, \"hi\", { }…"),
    },
    {
      icon: "🍱",
      title: "[]",
      note: say(locale, "খালি বক্স!", "empty box!"),
      caption: say(locale, "ফাঁদ: খালি [] truthy — বক্স আছে, ভিতর খালি।", "Trap: empty [] is truthy — the box exists, insides empty."),
    },
    {
      icon: "📏",
      title: "length",
      note: say(locale, "সঠিক চেক", "proper check"),
      caption: say(locale, "লিস্ট খালি? items.length === 0 দেখুন, if (!items) নয়।", "List empty? Check items.length === 0, not if (!items)."),
    },
  ];
  const active = items[step];
  return (
    <div>
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={cn(
              "rounded-2xl border p-4 text-center transition-all",
              i === step ? "border-lens bg-white shadow-lg scale-[1.02]" : "border-line bg-white/60 opacity-70",
            )}
          >
            <div className="text-2xl">{item.icon}</div>
            <p className="font-display mt-1 text-xl font-bold text-ink">{item.title}</p>
            <p className="mt-1 font-mono text-sm text-ink-muted">{item.note}</p>
          </div>
        ))}
      </div>
      <Caption>{active.caption}</Caption>
    </div>
  );
}

function ConditionalsScene({ step, locale }: { step: number; locale: Locale }) {
  const raining = step === 0 || step === 1;
  const captions = [
    say(locale, "জানালায় তাকাও… বৃষ্টি নাকি রোদ?", "Peek outside… rain or sun?"),
    raining
      ? say(locale, "বৃষ্টি! if → ছাতা নাও ☔", "Rain! if → take umbrella ☔")
      : say(locale, "রোদ! else → চশমা নাও 😎", "Sun! else → sunglasses 😎"),
    say(locale, "সিদ্ধান্ত হয়ে গেছে — এখন হাঁটো।", "Decision locked — now walk."),
    say(locale, "পরের লাইন। কোড (ও জীবন) চলতে থাকে!", "Next line. Code (and life) continues!"),
  ];
  const showRain = step < 2 ? raining : step === 2;
  return (
    <div>
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4">
        <div className="rounded-2xl border border-lens bg-white px-5 py-3 text-center shadow-sm">
          <div className="text-2xl">{step < 2 ? (raining ? "🌧️" : "☀️") : "🌤️"}</div>
          <p className="mt-1 text-sm font-bold text-ink">
            {say(locale, "if (বৃষ্টি) … else …", "if (raining) … else …")}
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-3">
          <div
            className={cn(
              "rounded-2xl border p-4 text-center transition-all",
              (step === 1 && raining) || step === 2
                ? "border-forest bg-forest-soft text-forest shadow-md scale-105"
                : "border-line bg-white/70 text-ink-muted",
            )}
          >
            <div className="text-2xl">☔</div>
            <p className="mt-1 text-xs font-bold">true → if</p>
            <p className="mt-1 text-sm font-semibold">{say(locale, "ছাতা", "Umbrella")}</p>
          </div>
          <div
            className={cn(
              "rounded-2xl border p-4 text-center transition-all",
              step === 3 || (step >= 2 && !showRain)
                ? "border-amber bg-amber-soft text-amber shadow-md scale-105"
                : "border-line bg-white/70 text-ink-muted",
            )}
          >
            <div className="text-2xl">😎</div>
            <p className="mt-1 text-xs font-bold">false → else</p>
            <p className="mt-1 text-sm font-semibold">{say(locale, "চশমা", "Sunglasses")}</p>
          </div>
        </div>
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function SwitchScene({ step, locale }: { step: number; locale: Locale }) {
  const cases = [
    { code: "1", dish: say(locale, "বিরিয়ানি", "Biryani"), icon: "🍚" },
    { code: "2", dish: say(locale, "তেহারি", "Tehari"), icon: "🥘" },
    { code: "3", dish: say(locale, "খিচুড়ি", "Khichuri"), icon: "🍲" },
    { code: "?", dish: say(locale, "মেনুতে নেই", "Not on menu"), icon: "🤷" },
  ];
  const captions = [
    say(locale, "অর্ডার কোড 1 → বিরিয়ানি কেস ম্যাচ!", "Order code 1 → biryani case matches!"),
    say(locale, "কোড 2 → তেহারি। break না দিলে নিচে পড়ে যাবে!", "Code 2 → tehari. Skip break and you fall through!"),
    say(locale, "কোড 3 → খিচুড়ি। প্রতি কেসে সাধারণত break দাও।", "Code 3 → khichuri. Usually break each case."),
    say(locale, "অজানা কোড → default: “মেনুতে নেই”।", "Unknown code → default: “not on the menu”."),
  ];
  return (
    <div>
      <div className="mb-3 text-center">
        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm border border-line">
          switch (orderCode)
        </span>
      </div>
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        {cases.map((item, i) => (
          <div
            key={item.code}
            className={cn(
              "rounded-2xl border p-4 text-center transition-all",
              i === step ? "border-lens bg-white shadow-lg scale-[1.02]" : "border-line bg-white/60 opacity-70",
            )}
          >
            <div className="text-2xl">{item.icon}</div>
            <p className="mt-1 font-mono text-sm font-bold text-lens-deep">
              case {item.code}:
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">{item.dish}</p>
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function LoopsScene({ step, locale }: { step: number; locale: Locale }) {
  const stages = [
    { icon: "😴", label: say(locale, "জাগাও", "Wake i"), code: "init" },
    { icon: "🤔", label: say(locale, "আর আছে?", "Still left?"), code: "check" },
    { icon: "🥟", label: say(locale, "একটা খাও", "Eat one"), code: "body" },
    { icon: "➕", label: say(locale, "আরেক রাউন্ড", "One more"), code: "i++" },
  ];
  const captions = [
    say(locale, "সিঙ্গাড়া পার্টি! i = ০ থেকে শুরু।", "Singara party! Start at i = 0."),
    say(locale, "এখনো সিঙ্গাড়া বাকি? (i < ৩)", "Any singara left? (i < 3)"),
    say(locale, "খাও! body = আসল কাজ।", "Nom! body = the real work."),
    say(
      locale,
      step < 3 ? "i++ — আবার চেক!" : "i = ৩… পেট ভরা, লুপ থামে 🎉",
      step < 3 ? "i++ — check again!" : "i = 3… full tummy, loop stops 🎉",
    ),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {stages.map((stage, index) => (
          <div key={stage.code} className="flex items-center gap-2">
            <div
              className={cn(
                "rounded-2xl border px-3 py-2 text-center transition-all",
                index === step
                  ? "border-lens bg-lens text-white shadow-lg scale-105"
                  : index < step
                    ? "border-forest/30 bg-forest-soft text-forest"
                    : "border-line bg-white text-ink-muted",
              )}
            >
              <div className="text-lg">{stage.icon}</div>
              <p className="text-[11px] font-bold">{stage.label}</p>
              <p className="font-mono text-[10px] opacity-80">{stage.code}</p>
            </div>
            {index < 3 && (
              <span className={cn("font-bold", index < step ? "text-lens" : "text-line")}>→</span>
            )}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-4 max-w-xs rounded-2xl border border-line bg-white px-6 py-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {say(locale, "সিঙ্গাড়া কাউন্টার", "Singara counter")}
        </p>
        <p className="font-display mt-1 text-4xl font-bold text-lens-deep">i = {step}</p>
        <p className="mt-2 text-sm text-ink-muted">
          {step < 3
            ? say(locale, "আরও আছে → চালিয়ে যাও", "Still hungry → keep going")
            : say(locale, "পেট ভরা → থামো!", "Full → stop!")}
        </p>
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerWhatIsScene({ step, locale }: { step: number; locale: Locale }) {
  const items = [
    { icon: "🍵", label: say(locale, "চাপাতা", "Tea") },
    { icon: "🥛", label: say(locale, "দুধ", "Milk") },
    { icon: "🍬", label: say(locale, "চিনি", "Sugar") },
    { icon: "📦", label: say(locale, "সিল বক্স", "Sealed box") },
  ];
  const captions = [
    say(locale, "অ্যাপের টুকরো আলাদা আলাদা থাকে।", "App pieces sit separate at first."),
    say(locale, "ডিপেন্ডেন্সিও সাথে নিতে হয়।", "Dependencies must travel with it."),
    say(locale, "সবকিছু এক রেসিপিতে জোড়া লাগে।", "Everything joins one recipe."),
    say(locale, "সিল বক্স = যেকোনো জায়গায় একই চা।", "Sealed box = same tea anywhere."),
  ];
  return (
    <div>
      <div className="mx-auto flex max-w-md flex-wrap items-end justify-center gap-3">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={cn(
              "rounded-2xl border px-4 py-3 text-center transition-all",
              index <= step
                ? "border-lens bg-white shadow-md scale-105"
                : "border-line bg-white/50 opacity-40",
              index === 3 && step === 3 && "bg-lens text-white border-lens",
            )}
          >
            <div className="text-2xl">{item.icon}</div>
            <p className="mt-1 text-[11px] font-bold">{item.label}</p>
          </div>
        ))}
      </div>
      {step === 3 ? (
        <p className="mt-4 text-center text-sm font-semibold text-lens-deep">
          {say(locale, "→ ল্যাপটপ · CI · সার্ভার", "→ laptop · CI · server")}
        </p>
      ) : null}
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerProblemsScene({ step, locale }: { step: number; locale: Locale }) {
  const laptops = [
    { ver: "Node 18", broken: true },
    { ver: "Node 20", broken: false },
    { ver: "Node 22", broken: true },
  ];
  const captions = [
    say(locale, "তিন ল্যাপটপ — তিন ভার্সন।", "Three laptops — three versions."),
    say(locale, "একই প্রজেক্ট কোথাও ভাঙে।", "The same project breaks on some machines."),
    say(locale, "ম্যানুয়াল সেটআপ ধীর ও ঝুঁকিপূর্ণ।", "Manual setup is slow and risky."),
    say(locale, "এক image সবাইকে এক ভার্সনে আনে।", "One image pins the same version for all."),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {laptops.map((lap, index) => (
          <div
            key={lap.ver}
            className={cn(
              "w-24 rounded-2xl border p-3 text-center transition-all",
              step < 3
                ? index === step
                  ? "border-rose bg-rose-soft shadow-md scale-105"
                  : "border-line bg-white"
                : "border-forest/40 bg-forest-soft",
            )}
          >
            <div className="text-2xl">💻</div>
            <p className="mt-1 font-mono text-[11px] font-bold">{lap.ver}</p>
            <p className="mt-1 text-[10px] font-semibold">
              {step < 3
                ? lap.broken
                  ? say(locale, "ভাঙে", "breaks")
                  : say(locale, "চলে", "works")
                : "Node 20 ✓"}
            </p>
          </div>
        ))}
      </div>
      {step === 3 ? (
        <div className="mx-auto mt-4 max-w-xs rounded-2xl border border-lens bg-lens px-4 py-3 text-center text-white shadow-lg">
          <p className="text-xs font-bold uppercase tracking-wider opacity-80">Docker image</p>
          <p className="mt-1 font-mono text-sm font-bold">node:20-alpine</p>
        </div>
      ) : null}
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerVmVsContainerScene({ step, locale }: { step: number; locale: Locale }) {
  const captions = [
    say(locale, "VM = আলাদা বাড়ি + পুরো guest OS।", "VM = whole house + full guest OS."),
    say(locale, "প্রতিটি VM নিজের কার্নেল নিয়ে চলে।", "Each VM carries its own kernel."),
    say(locale, "Container = এক ভবনে আলাদা ফ্ল্যাট।", "Container = apartments in one building."),
    say(locale, "শেয়ার্ড কার্নেল — হালকা ও দ্রুত।", "Shared kernel — lighter and faster."),
  ];
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div
          className={cn(
            "rounded-2xl border p-4 transition-all",
            step <= 1 ? "border-amber bg-amber-soft/80 shadow-md" : "border-line bg-white/60 opacity-60",
          )}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-amber">VM</p>
          <div className="mt-3 space-y-2">
            <div className="rounded-xl bg-white px-3 py-2 text-center text-xs font-semibold">
              App
            </div>
            <div className="rounded-xl bg-white px-3 py-2 text-center text-xs font-semibold">
              Guest OS + kernel
            </div>
            <div className="rounded-xl border border-dashed border-line px-3 py-2 text-center text-[10px] text-ink-muted">
              Hypervisor
            </div>
          </div>
        </div>
        <div
          className={cn(
            "rounded-2xl border p-4 transition-all",
            step >= 2 ? "border-lens bg-lens-soft/80 shadow-md" : "border-line bg-white/60 opacity-60",
          )}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-lens-deep">
            Container
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white px-2 py-3 text-center text-[11px] font-semibold">
              App A
            </div>
            <div className="rounded-xl bg-white px-2 py-3 text-center text-[11px] font-semibold">
              App B
            </div>
          </div>
          <div className="mt-2 rounded-xl bg-lens px-3 py-2 text-center text-xs font-bold text-white">
            Shared host kernel
          </div>
        </div>
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerImageVsContainerScene({ step, locale }: { step: number; locale: Locale }) {
  const cookies = ["🍪", "🍪", "🍪"];
  const captions = [
    say(locale, "Image = কুকির ছাঁচ (টেমপ্লেট)।", "Image = cookie cutter (template)."),
    say(locale, "এক ছাঁচ থেকে প্রথম কুকি।", "First cookie from one cutter."),
    say(locale, "আরও কুকি — একই ছাঁচ।", "More cookies — same cutter."),
    say(locale, "কুকি মুছলে ছাঁচ থেকে যায়।", "Delete cookies; the cutter remains."),
  ];
  return (
    <div>
      <div className="flex flex-col items-center gap-4">
        <div
          className={cn(
            "rounded-2xl border border-lens bg-white px-6 py-3 text-center shadow-md transition-all",
            step === 0 && "scale-110",
          )}
        >
          <p className="text-3xl">⬡</p>
          <p className="mt-1 text-xs font-bold text-lens-deep">nginx:alpine</p>
          <p className="text-[10px] text-ink-muted">image</p>
        </div>
        <div className="flex gap-3">
          {cookies.map((c, index) => (
            <div
              key={index}
              className={cn(
                "rounded-2xl border px-4 py-3 text-center transition-all",
                step > index
                  ? step === 3 && index > 0
                    ? "border-line opacity-20 scale-90"
                    : "border-forest/40 bg-forest-soft scale-105"
                  : "border-dashed border-line opacity-30",
              )}
            >
              <div className="text-2xl">{step === 3 && index > 0 ? "💨" : c}</div>
              <p className="mt-1 font-mono text-[10px] font-bold">web-{index + 1}</p>
            </div>
          ))}
        </div>
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerArchScene({ step, locale }: { step: number; locale: Locale }) {
  const nodes = [
    { icon: "💻", label: "Client" },
    { icon: "⚙️", label: "Daemon" },
    { icon: "🗄️", label: "Host" },
    { icon: "☁️", label: "Registry" },
  ];
  const captions = [
    say(locale, "আপনি client দিয়ে কমান্ড দেন।", "You send commands with the client."),
    say(locale, "Daemon আসল কাজ করে।", "The daemon does the real work."),
    say(locale, "Host-এ কন্টেইনার চলে।", "Containers run on the host."),
    say(locale, "Registry image রাখে ও দেয়।", "The registry stores and serves images."),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {nodes.map((node, index) => (
          <div key={node.label} className="flex items-center gap-2">
            <div
              className={cn(
                "rounded-2xl border px-4 py-3 text-center transition-all",
                index === step
                  ? "border-lens bg-lens text-white shadow-lg scale-105"
                  : "border-line bg-white text-ink",
              )}
            >
              <div className="text-2xl">{node.icon}</div>
              <p className="mt-1 text-xs font-bold">{node.label}</p>
            </div>
            {index < 3 && <span className="font-bold text-line">→</span>}
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerClientDaemonScene({ step, locale }: { step: number; locale: Locale }) {
  const bubbles = [
    "docker run …",
    "API request",
    "create container",
    say(locale, "চলছে ✓", "running ✓"),
  ];
  const captions = [
    say(locale, "CLI/UI = client — আপনি অর্ডার দেন।", "CLI/UI = client — you place the order."),
    say(locale, "অর্ডার daemon API-তে যায়।", "The order goes to the daemon API."),
    say(locale, "Daemon রান্নাঘর — আসল কাজ এখানে।", "Daemon is the kitchen — real work happens here."),
    say(locale, "ফলাফল ফিরে আসে; client শুধু দেখায়।", "Result returns; the client only displays it."),
  ];
  return (
    <div>
      <div className="mx-auto grid max-w-lg grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div
          className={cn(
            "rounded-2xl border p-4 text-center transition-all",
            step === 0 || step === 3
              ? "border-lens bg-lens text-white shadow-lg"
              : "border-line bg-white",
          )}
        >
          <div className="text-3xl">💻</div>
          <p className="mt-1 text-xs font-bold">Client</p>
          <p className="mt-2 rounded-lg bg-black/10 px-2 py-1 font-mono text-[10px]">
            {bubbles[step]}
          </p>
        </div>
        <div className="text-center">
          <p
            className={cn(
              "text-2xl font-bold transition-all",
              step === 1 || step === 2 ? "text-lens scale-125" : "text-line",
            )}
          >
            {step >= 2 ? "←" : "→"}
          </p>
          <p className="text-[10px] font-semibold text-ink-muted">API</p>
        </div>
        <div
          className={cn(
            "rounded-2xl border p-4 text-center transition-all",
            step === 1 || step === 2
              ? "border-lens bg-lens text-white shadow-lg"
              : "border-line bg-white",
          )}
        >
          <div className="text-3xl">⚙️</div>
          <p className="mt-1 text-xs font-bold">Daemon</p>
          <p className="mt-2 text-[10px] opacity-80">dockerd</p>
        </div>
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerEngineScene({ step, locale }: { step: number; locale: Locale }) {
  const layers = [
    { label: "CLI / API", note: say(locale, "কমান্ড লেয়ার", "command layer") },
    { label: "dockerd", note: say(locale, "daemon কোর", "daemon core") },
    { label: "containerd", note: say(locale, "কন্টেইনার ম্যানেজার", "container manager") },
    { label: "runc", note: say(locale, "প্রসেস চালায়", "runs the process") },
  ];
  const captions = [
    say(locale, "Engine = কোর রানটাইম স্ট্যাক।", "Engine = the core runtime stack."),
    say(locale, "dockerd অর্ডার নেয় ও সমন্বয় করে।", "dockerd takes orders and coordinates."),
    say(locale, "নিচে containerd কন্টেইনার ম্যানেজ করে।", "Below that, containerd manages containers."),
    say(locale, "runc শেষে প্রসেস চালু করে।", "runc finally starts the process."),
  ];
  return (
    <div>
      <div className="mx-auto max-w-sm space-y-2">
        {layers.map((layer, index) => (
          <div
            key={layer.label}
            className={cn(
              "rounded-2xl border px-4 py-3 transition-all",
              index === step
                ? "border-lens bg-lens text-white shadow-lg scale-[1.03]"
                : index < step
                  ? "border-forest/30 bg-forest-soft"
                  : "border-line bg-white opacity-50",
            )}
            style={{ marginLeft: `${index * 8}px`, marginRight: `${index * 8}px` }}
          >
            <p className="font-mono text-sm font-bold">{layer.label}</p>
            <p className="text-[11px] opacity-80">{layer.note}</p>
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerDesktopScene({ step, locale }: { step: number; locale: Locale }) {
  const captions = [
    say(locale, "Desktop = স্টার্ট বাটনসহ অল‑ইন‑ওয়ান অ্যাপ।", "Desktop = all-in-one app with a start button."),
    say(locale, "ভিতরে Engine চালু হয়।", "Engine starts underneath."),
    say(locale, "CPU/RAM স্লাইডার ল্যাপটপ সীমা দেয়।", "CPU/RAM sliders bound your laptop."),
    say(locale, "লোকাল ডেভের জন্য; সার্ভারে Engine।", "For local dev; servers use Engine."),
  ];
  return (
    <div>
      <div className="mx-auto max-w-sm rounded-[1.5rem] border border-line bg-white p-4 shadow-md">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Docker Desktop
          </p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-bold",
              step >= 1 ? "bg-forest-soft text-forest" : "bg-amber-soft text-amber",
            )}
          >
            {step >= 1 ? "running" : "stopped"}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-center">
          <div
            className={cn(
              "grid h-16 w-16 place-items-center rounded-full text-2xl transition-all",
              step >= 1 ? "bg-lens text-white shadow-lg scale-110" : "bg-line/60 text-ink-muted",
            )}
          >
            {step >= 1 ? "▶" : "⏸"}
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="w-10 text-ink-muted">CPU</span>
            <div className="h-2 flex-1 rounded-full bg-bg-elevated">
              <div
                className="h-2 rounded-full bg-lens transition-all"
                style={{ width: step >= 2 ? "45%" : "10%" }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="w-10 text-ink-muted">RAM</span>
            <div className="h-2 flex-1 rounded-full bg-bg-elevated">
              <div
                className="h-2 rounded-full bg-amber transition-all"
                style={{ width: step >= 2 ? "60%" : "10%" }}
              />
            </div>
          </div>
        </div>
        {step === 3 ? (
          <p className="mt-3 rounded-xl bg-lens-soft px-3 py-2 text-center text-[11px] font-semibold text-lens-deep">
            {say(locale, "Dev laptop ✓ · Prod server → Engine", "Dev laptop ✓ · Prod server → Engine")}
          </p>
        ) : null}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerRegistryScene({ step, locale }: { step: number; locale: Locale }) {
  const shelves = ["nginx", "redis", "postgres", "shop-api"];
  const captions = [
    say(locale, "Registry = image-এর অ্যাপ স্টোর।", "Registry = an app store for images."),
    say(locale, "Docker Hub পাবলিক তাক।", "Docker Hub is the public shelf."),
    say(locale, "pull মানে তাক থেকে বক্স নামানো।", "pull means taking a box off the shelf."),
    say(locale, "প্রাইভেট registry টিমের নিজস্ব তাক।", "A private registry is the team shelf."),
  ];
  return (
    <div>
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-gradient-to-b from-sky-50 to-white p-4">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-ink-muted">
          {step === 3 ? "ghcr.io/example-org" : "Docker Hub"}
        </p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {shelves.map((name, index) => (
            <div
              key={name}
              className={cn(
                "rounded-xl border px-2 py-3 text-center transition-all",
                index === step
                  ? "border-lens bg-lens text-white shadow-lg -translate-y-2"
                  : "border-line bg-white",
                step === 2 && index === 0 && "ring-2 ring-amber",
              )}
            >
              <div className="text-lg">📦</div>
              <p className="mt-1 font-mono text-[9px] font-bold">{name}</p>
            </div>
          ))}
        </div>
        {step === 2 ? (
          <p className="mt-3 text-center font-mono text-xs font-semibold text-lens-deep">
            docker pull nginx:alpine ↓
          </p>
        ) : null}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}

function DockerLifecycleScene({ step, locale }: { step: number; locale: Locale }) {
  const states = [
    { icon: "🆕", label: "create/run" },
    { icon: "🟢", label: "running" },
    { icon: "⏸️", label: "stopped" },
    { icon: "🗑️", label: "removed" },
  ];
  const captions = [
    say(locale, "Image থেকে container তৈরি/চালু।", "Create/start a container from an image."),
    say(locale, "প্রসেস চলছে — docker ps-এ দেখা যায়।", "Process is up — visible in docker ps."),
    say(locale, "stop থামায় — মুছে না।", "stop halts it — does not delete."),
    say(locale, "rm মুছে ফেলে — নাম আবার ব্যবহারযোগ্য।", "rm deletes it — name can be reused."),
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {states.map((state, index) => (
          <div key={state.label} className="flex items-center gap-2">
            <div
              className={cn(
                "rounded-2xl border px-3 py-2 text-center transition-all",
                index === step
                  ? "border-lens bg-lens text-white shadow-lg scale-105"
                  : index < step
                    ? "border-forest/30 bg-forest-soft text-forest"
                    : "border-line bg-white text-ink-muted",
              )}
            >
              <div className="text-lg">{state.icon}</div>
              <p className="font-mono text-[11px] font-bold">{state.label}</p>
            </div>
            {index < 3 && (
              <span className={cn("font-bold", index < step ? "text-lens" : "text-line")}>
                →
              </span>
            )}
          </div>
        ))}
      </div>
      <Caption>{captions[step]}</Caption>
    </div>
  );
}
