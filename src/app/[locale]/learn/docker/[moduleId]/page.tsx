import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getModule, dockerModules } from "@/content/docker/modules";
import { getTopicsByModule } from "@/content/docker/topics";
import { t as localize } from "@/content/docker/i18n";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; moduleId: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    dockerModules.map((mod) => ({ locale, moduleId: mod.id })),
  );
}

export default async function DockerModulePage({ params }: Props) {
  const { locale, moduleId } = await params;
  setRequestLocale(locale);
  const mod = getModule(moduleId);
  if (!mod) notFound();

  const loc = (await getLocale()) as Locale;
  const t = await getTranslations("learn");
  const topics = getTopicsByModule(moduleId);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/learn/docker"
        className="text-sm font-medium text-lens-deep hover:underline"
      >
        ← {t("dockerTitle")}
      </Link>

      <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-ink">
        {localize(mod.title, loc)}
      </h1>
      <p className="mt-3 text-lg text-ink-muted">
        {localize(mod.description, loc)}
      </p>

      <div className="mt-6 grid gap-3 rounded-[1.5rem] border border-line bg-bg-elevated p-5 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t("visualFlow")}
          </p>
          <p className="mt-1 text-sm text-ink">
            {localize(mod.animationTheme, loc)}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t("time")}
          </p>
          <p className="mt-1 text-sm text-ink">
            ~{mod.estimatedHours} {t("hours")}
          </p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">
          {t("topics")}
        </h2>
        {topics.length === 0 ? (
          <div className="mt-4 space-y-3">
            <p className="text-ink-muted">{t("comingSoon")}</p>
            {mod.topicIds.length > 0 ? (
              <ol className="space-y-2 text-sm text-ink-muted">
                {mod.topicIds.map((id, index) => (
                  <li key={id} className="rounded-xl border border-dashed border-line px-4 py-3">
                    {index + 1}. {id}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        ) : (
          <ol className="mt-4 space-y-3">
            {topics.map((topic, index) => (
              <li key={topic.id}>
                <Link
                  href={`/learn/docker/${moduleId}/${topic.id}`}
                  className="flex items-center justify-between gap-3 rounded-[1.15rem] border border-line bg-white px-4 py-4 transition hover:border-lens/40 hover:shadow-[var(--shadow)]"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lens-soft text-sm font-bold text-lens-deep">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">
                        {localize(topic.title, loc)}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {t(topic.difficulty)} · {topic.estimatedMinutes}{" "}
                        {t("minutes")}
                      </p>
                    </div>
                  </div>
                  <span className="text-lens">→</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="mt-10 rounded-[1.5rem] border border-line bg-gradient-to-br from-white to-lens-soft/40 p-6">
        <h2 className="font-display text-xl font-semibold text-ink">
          {t("project")}
        </h2>
        <p className="mt-2 font-semibold text-ink">
          {localize(mod.project.title, loc)}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {localize(mod.project.description, loc)}
        </p>
        {mod.project.goals.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm text-ink">
            {mod.project.goals.map((goal) => (
              <li key={goal.en}>• {localize(goal, loc)}</li>
            ))}
          </ul>
        )}
        {mod.project.requirements && mod.project.requirements.length > 0 ? (
          <>
            <p className="mt-4 text-sm font-semibold text-ink">
              {t("requirements")}
            </p>
            <ul className="mt-2 space-y-2 text-sm text-ink">
              {mod.project.requirements.map((item) => (
                <li key={item.en}>• {localize(item, loc)}</li>
              ))}
            </ul>
          </>
        ) : null}
        {mod.project.expectedCommands &&
        mod.project.expectedCommands.length > 0 ? (
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
            <code>{mod.project.expectedCommands.join("\n")}</code>
          </pre>
        ) : null}
        {mod.project.validationSteps &&
        mod.project.validationSteps.length > 0 ? (
          <>
            <p className="mt-4 text-sm font-semibold text-ink">
              {t("validation")}
            </p>
            <ul className="mt-2 space-y-2 text-sm text-ink">
              {mod.project.validationSteps.map((item) => (
                <li key={item.en}>• {localize(item, loc)}</li>
              ))}
            </ul>
          </>
        ) : null}
        {mod.project.failureScenarios &&
        mod.project.failureScenarios.length > 0 ? (
          <>
            <p className="mt-4 text-sm font-semibold text-ink">
              {t("failureScenarios")}
            </p>
            <ul className="mt-2 space-y-2 text-sm text-ink">
              {mod.project.failureScenarios.map((item) => (
                <li key={item.en}>• {localize(item, loc)}</li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      <section className="mt-4 rounded-[1.5rem] border border-line bg-amber-soft/40 p-6">
        <h2 className="font-display text-xl font-semibold text-ink">
          {t("assessment")}
        </h2>
        <p className="mt-2 font-semibold text-ink">
          {localize(mod.assessment.title, loc)}
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          {localize(mod.assessment.description, loc)}
        </p>
        {mod.project.assessmentQuestions &&
        mod.project.assessmentQuestions.length > 0 ? (
          <ol className="mt-4 space-y-4 text-sm text-ink">
            {mod.project.assessmentQuestions.map((q, index) => (
              <li key={q.question.en}>
                <p className="font-semibold">
                  {index + 1}. {localize(q.question, loc)}
                </p>
                <ul className="mt-2 space-y-1 text-ink-muted">
                  {q.options.map((opt, optIndex) => (
                    <li key={opt.en}>
                      {String.fromCharCode(65 + optIndex)}.{" "}
                      {localize(opt, loc)}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        ) : null}
        {mod.project.debuggingExercise ? (
          <div className="mt-4">
            <p className="text-sm font-semibold text-ink">
              {t("debugChallenge")}
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              {localize(mod.project.debuggingExercise.prompt, loc)}
            </p>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-rose-200">
              <code>{mod.project.debuggingExercise.brokenCode}</code>
            </pre>
          </div>
        ) : null}
      </section>
    </div>
  );
}
