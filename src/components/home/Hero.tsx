"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-5xl font-bold tracking-tight text-ink sm:text-7xl"
          >
            {t("brand")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 max-w-xl text-2xl font-semibold leading-snug text-ink sm:text-3xl"
          >
            {t("headline")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {t("sub")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/learn/docker"
              className="rounded-full bg-lens px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-lens/25 transition hover:bg-lens-deep"
            >
              {t("ctaPrimary")}
            </Link>
            <Link
              href="/learn/docker#roadmap"
              className="rounded-full border border-line bg-bg-elevated px-6 py-3 text-sm font-semibold text-ink transition hover:border-lens/40"
            >
              {t("ctaSecondary")}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="relative mx-auto aspect-square w-full max-w-md"
          aria-hidden
        >
          <div className="absolute inset-8 rounded-full bg-lens/15 blur-2xl" />
          <div className="glass-panel absolute inset-0 overflow-hidden rounded-[2rem] p-6">
            <HeroLensVisual />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroLensVisual() {
  const layers = [
    { label: "Image", delay: 0 },
    { label: "Run", delay: 0.15 },
    { label: "Net", delay: 0.3 },
    { label: "Prod", delay: 0.45 },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
        <span>Visual flow</span>
        <span className="rounded-full bg-lens-soft px-2 py-1 text-lens-deep">
          live
        </span>
      </div>
      <div className="relative mx-auto grid h-56 w-56 place-items-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-lens/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-6 rounded-full border border-dashed border-amber/50"
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-12 rounded-full bg-gradient-to-br from-lens to-lens-deep lens-ring" />
        <div className="absolute inset-[4.5rem] rounded-full bg-bg-elevated" />
        <motion.div
          className="absolute h-3 w-3 rounded-full bg-amber"
          animate={{
            x: [0, 70, 0, -70, 0],
            y: [-70, 0, 70, 0, -70],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {layers.map((layer) => (
          <motion.div
            key={layer.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + layer.delay }}
            className="rounded-xl border border-line bg-white/70 px-2 py-2 text-center text-[11px] font-semibold text-ink"
          >
            {layer.label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
