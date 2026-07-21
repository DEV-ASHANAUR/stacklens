"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Props = {
  shortText: string;
  whyImportant: string;
  easyExample: string;
  boardUnderstanding: string;
};

export function UnderstandingPanel({
  shortText,
  whyImportant,
  easyExample,
  boardUnderstanding,
}: Props) {
  const t = useTranslations("learn");
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div className="rounded-[1.25rem] border border-line bg-bg-elevated p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lens-deep">
          {t("quickTake")}
        </p>
        <p className="mt-3 leading-relaxed text-ink">{shortText}</p>
        <p className="mt-3 leading-relaxed text-ink-muted">{whyImportant}</p>
      </div>

      <div className="rounded-[1.25rem] border border-amber/25 bg-amber-soft/50 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
          {t("easyExample")}
        </p>
        <p className="mt-3 text-base leading-relaxed text-ink">{easyExample}</p>
      </div>

      <div className="rounded-[1.25rem] border border-line bg-white/80 p-5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-3 text-left"
          aria-expanded={open}
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {t("boardUnderstanding")}
            </span>
            <span className="mt-1 block font-display text-lg font-semibold text-ink">
              {open ? t("hideBoard") : t("showBoard")}
            </span>
          </span>
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-bg-elevated text-lg transition-transform ${open ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>

        {open && (
          <div className="mt-4 space-y-3 border-t border-line pt-4">
            {boardUnderstanding.split("\n\n").map((para) => (
              <p key={para.slice(0, 24)} className="leading-relaxed text-ink">
                {para}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
