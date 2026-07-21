"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Props = {
  prompt: string;
  starterCode: string;
  solution: string;
  hints: string[];
};

export function ExercisePanel({ prompt, starterCode, solution, hints }: Props) {
  const t = useTranslations("learn");
  const [code, setCode] = useState(starterCode);
  const [showSolution, setShowSolution] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  return (
    <div className="rounded-[1.25rem] border border-line bg-bg-elevated p-5">
      <p className="text-sm leading-relaxed text-ink">{prompt}</p>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        className="mt-4 h-40 w-full resize-y rounded-xl border border-line bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100 outline-none ring-lens focus:ring-2"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          className="rounded-full bg-lens px-4 py-2 text-xs font-semibold text-white"
        >
          {t("showSolution")}
        </button>
        {hints.length > 0 && (
          <button
            type="button"
            onClick={() => setHintIndex((i) => Math.min(i + 1, hints.length))}
            className="rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-ink"
          >
            Hint {Math.min(hintIndex + 1, hints.length)}/{hints.length}
          </button>
        )}
      </div>
      {hintIndex > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-ink-muted">
          {hints.slice(0, hintIndex).map((hint) => (
            <li key={hint}>• {hint}</li>
          ))}
        </ul>
      )}
      {showSolution && (
        <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
          <code>{solution}</code>
        </pre>
      )}
    </div>
  );
}
