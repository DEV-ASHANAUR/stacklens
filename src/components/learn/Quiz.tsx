"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { QuizQuestion } from "@/content/js/types";
import { cn } from "@/lib/cn";

type Props = {
  questions: QuizQuestion[];
  labels: {
    question: string;
    options: string[];
    explanation: string;
  }[];
};

export function Quiz({ questions, labels }: Props) {
  const t = useTranslations("learn");
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => questions.map(() => null),
  );
  const [revealed, setRevealed] = useState<boolean[]>(
    () => questions.map(() => false),
  );

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => {
        const selected = answers[qi];
        const show = revealed[qi];
        const correct = selected === q.correctIndex;

        return (
          <div
            key={qi}
            className="rounded-[1.25rem] border border-line bg-bg-elevated p-5"
          >
            <p className="text-sm font-semibold text-ink">
              {qi + 1}. {labels[qi]?.question}
            </p>
            <div className="mt-4 space-y-2">
              {q.options.map((_, oi) => (
                <button
                  key={oi}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => {
                      const next = [...prev];
                      next[qi] = oi;
                      return next;
                    });
                    setRevealed((prev) => {
                      const next = [...prev];
                      next[qi] = false;
                      return next;
                    });
                  }}
                  className={cn(
                    "block w-full rounded-xl border px-4 py-3 text-left text-sm transition",
                    selected === oi
                      ? "border-lens bg-lens-soft text-lens-deep"
                      : "border-line bg-white hover:border-lens/30",
                  )}
                >
                  {labels[qi]?.options[oi]}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={selected === null}
                onClick={() =>
                  setRevealed((prev) => {
                    const next = [...prev];
                    next[qi] = true;
                    return next;
                  })
                }
                className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                {t("checkAnswer")}
              </button>
              {show && (
                <span
                  className={cn(
                    "text-sm font-semibold",
                    correct ? "text-forest" : "text-rose",
                  )}
                >
                  {correct ? t("correct") : t("incorrect")}
                </span>
              )}
            </div>
            {show && (
              <p className="mt-3 rounded-xl bg-lens-soft/60 px-4 py-3 text-sm text-ink">
                {labels[qi]?.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
