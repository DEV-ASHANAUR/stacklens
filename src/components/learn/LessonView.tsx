import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { VisualStage } from "./VisualStage";
import { ExercisePanel } from "./ExercisePanel";
import { Quiz } from "./Quiz";
import { UnderstandingPanel } from "./UnderstandingPanel";

type LocaleText = { bn: string; en: string };

type QuizQuestion = {
  question: LocaleText;
  options: LocaleText[];
  correctIndex: number;
  explanation: LocaleText;
};

type LessonTopic = {
  id: string;
  moduleId: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  title: LocaleText;
  explanation: LocaleText;
  easyExample: LocaleText;
  boardUnderstanding: LocaleText;
  whyImportant: LocaleText;
  realWorldExample: LocaleText;
  codeExample: string;
  expectedOutput?: string;
  visualIdea: LocaleText;
  interactiveExercise: {
    prompt: LocaleText;
    starterCode: string;
    solution: string;
    hints: LocaleText[];
  };
  commonMistake: LocaleText;
  debuggingChallenge: {
    brokenCode: string;
    prompt: LocaleText;
    fix: string;
  };
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
  securityConsiderations?: LocaleText;
  practiceContext?: "development" | "production" | "both";
  commandLesson?: {
    flags: { flag: string; meaning: LocaleText }[];
    expectedOutput: string;
    internalChanges: LocaleText;
    cleanupCommand: string;
    destructiveWarning?: LocaleText;
  };
  dockerfileLesson?: {
    dockerfile: string;
    instructionNotes: LocaleText[];
    folderStructure: string;
    dockerignore: string;
    buildCommand: string;
    runCommand: string;
    validationSteps: LocaleText[];
    brokenExample: string;
    productionImprovements: LocaleText[];
  };
  composeLesson?: {
    composeYaml: string;
    explanations: LocaleText[];
    startupCommand: string;
    shutdownCommand: string;
    communicationNotes: LocaleText;
    healthChecks: string;
    cleanupCommand: string;
    readinessNote: LocaleText;
  };
};

type Props = {
  topic: LessonTopic;
  prev?: LessonTopic;
  next?: LessonTopic;
  prerequisiteTopics: LessonTopic[];
  basePath: "/learn/js" | "/learn/docker";
  localize: (text: LocaleText, locale: Locale) => string;
};

export async function LessonView({
  topic,
  prev,
  next,
  prerequisiteTopics,
  basePath,
  localize,
}: Props) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("learn");
  const difficultyLabel = t(topic.difficulty);

  function topicHref(item: LessonTopic) {
    return `${basePath}/${item.moduleId}/${item.id}` as const;
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <Link
          href={`${basePath}/${topic.moduleId}`}
          className="text-sm font-medium text-lens-deep hover:underline"
        >
          ← {t("backToModule")}
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-lens-soft px-3 py-1 text-xs font-semibold text-lens-deep">
            {t("difficulty")}: {difficultyLabel}
          </span>
          <span className="rounded-full bg-amber-soft px-3 py-1 text-xs font-semibold text-amber">
            {t("time")}: {topic.estimatedMinutes} {t("minutes")}
          </span>
          {topic.practiceContext ? (
            <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-muted">
              {t(`context.${topic.practiceContext}`)}
            </span>
          ) : null}
        </div>
        <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {localize(topic.title, locale)}
        </h1>
      </div>

      {prerequisiteTopics.length > 0 && (
        <section className="rounded-[1.25rem] border border-line bg-white/70 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {t("prerequisites")}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {prerequisiteTopics.map((prereq) => (
              <Link
                key={prereq.id}
                href={topicHref(prereq)}
                className="rounded-full border border-line bg-bg-elevated px-3 py-1 text-sm text-ink hover:border-lens/40"
              >
                {localize(prereq.title, locale)}
              </Link>
            ))}
          </div>
        </section>
      )}

      <VisualStage
        topicId={topic.id}
        idea={localize(topic.visualIdea, locale)}
      />

      <UnderstandingPanel
        shortText={localize(topic.explanation, locale)}
        whyImportant={localize(topic.whyImportant, locale)}
        easyExample={localize(topic.easyExample, locale)}
        boardUnderstanding={localize(topic.boardUnderstanding, locale)}
      />

      <Section title={t("realWorld")}>
        <p className="leading-relaxed text-ink">
          {localize(topic.realWorldExample, locale)}
        </p>
      </Section>

      <Section title={t("codeExample")}>
        <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm leading-relaxed text-emerald-100">
          <code>{topic.codeExample}</code>
        </pre>
      </Section>

      {topic.expectedOutput ? (
        <Section title={t("expectedOutput")}>
          <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm leading-relaxed text-sky-100">
            <code>{topic.expectedOutput}</code>
          </pre>
        </Section>
      ) : null}

      {topic.commandLesson ? (
        <Section title={t("commandDetails")}>
          <ul className="space-y-2 text-sm text-ink">
            {topic.commandLesson.flags.map((item) => (
              <li key={item.flag}>
                <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-xs">
                  {item.flag}
                </code>
                <span className="text-ink-muted">
                  {" "}
                  — {localize(item.meaning, locale)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold text-ink">
            {t("internalChanges")}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            {localize(topic.commandLesson.internalChanges, locale)}
          </p>
          <p className="mt-4 text-sm font-semibold text-ink">{t("cleanup")}</p>
          <pre className="mt-1 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
            <code>{topic.commandLesson.cleanupCommand}</code>
          </pre>
          {topic.commandLesson.destructiveWarning ? (
            <p className="mt-3 rounded-xl border border-rose/20 bg-rose-soft/70 px-4 py-3 text-sm text-ink">
              {localize(topic.commandLesson.destructiveWarning, locale)}
            </p>
          ) : null}
        </Section>
      ) : null}

      {topic.dockerfileLesson ? (
        <Section title={t("dockerfileLesson")}>
          <p className="mb-2 text-sm font-semibold text-ink">
            {t("folderStructure")}
          </p>
          <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
            <code>{topic.dockerfileLesson.folderStructure}</code>
          </pre>
          <p className="mb-2 mt-4 text-sm font-semibold text-ink">Dockerfile</p>
          <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
            <code>{topic.dockerfileLesson.dockerfile}</code>
          </pre>
          <p className="mb-2 mt-4 text-sm font-semibold text-ink">
            .dockerignore
          </p>
          <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
            <code>{topic.dockerfileLesson.dockerignore}</code>
          </pre>
          <ul className="mt-4 space-y-2 text-sm text-ink">
            {topic.dockerfileLesson.instructionNotes.map((note) => (
              <li key={note.en}>• {localize(note, locale)}</li>
            ))}
          </ul>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-sky-100">
            <code>{`${topic.dockerfileLesson.buildCommand}\n${topic.dockerfileLesson.runCommand}`}</code>
          </pre>
          <p className="mt-4 text-sm font-semibold text-ink">
            {t("brokenExample")}
          </p>
          <pre className="mt-1 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-rose-200">
            <code>{topic.dockerfileLesson.brokenExample}</code>
          </pre>
        </Section>
      ) : null}

      {topic.composeLesson ? (
        <Section title={t("composeLesson")}>
          <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
            <code>{topic.composeLesson.composeYaml}</code>
          </pre>
          <ul className="mt-4 space-y-2 text-sm text-ink">
            {topic.composeLesson.explanations.map((note) => (
              <li key={note.en}>• {localize(note, locale)}</li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl border border-amber/30 bg-amber-soft/50 px-4 py-3 text-sm text-ink">
            {localize(topic.composeLesson.readinessNote, locale)}
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-sky-100">
            <code>{`${topic.composeLesson.startupCommand}\n${topic.composeLesson.shutdownCommand}\n${topic.composeLesson.cleanupCommand}`}</code>
          </pre>
        </Section>
      ) : null}

      {topic.securityConsiderations ? (
        <Section title={t("security")}>
          <p className="rounded-xl border border-amber/25 bg-amber-soft/60 px-4 py-3 text-sm leading-relaxed text-ink">
            {localize(topic.securityConsiderations, locale)}
          </p>
        </Section>
      ) : null}

      <Section title={t("exercise")}>
        <ExercisePanel
          prompt={localize(topic.interactiveExercise.prompt, locale)}
          starterCode={topic.interactiveExercise.starterCode}
          solution={topic.interactiveExercise.solution}
          hints={topic.interactiveExercise.hints.map((h) =>
            localize(h, locale),
          )}
        />
      </Section>

      <Section title={t("commonMistake")}>
        <p className="rounded-xl border border-rose/20 bg-rose-soft/70 px-4 py-3 text-sm leading-relaxed text-ink">
          {localize(topic.commonMistake, locale)}
        </p>
      </Section>

      <Section title={t("debugChallenge")}>
        <p className="mb-3 text-sm leading-relaxed text-ink">
          {localize(topic.debuggingChallenge.prompt, locale)}
        </p>
        <pre className="overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-rose-200">
          <code>{topic.debuggingChallenge.brokenCode}</code>
        </pre>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-[#0f1a17] p-4 font-mono text-sm text-emerald-100">
          <code>{topic.debuggingChallenge.fix}</code>
        </pre>
      </Section>

      <Section title={t("quiz")}>
        <Quiz
          questions={topic.quiz}
          labels={topic.quiz.map((q) => ({
            question: localize(q.question, locale),
            options: q.options.map((o) => localize(o, locale)),
            explanation: localize(q.explanation, locale),
          }))}
        />
      </Section>

      <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        {prev ? (
          <Link
            href={topicHref(prev)}
            className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink"
          >
            ← {t("prevTopic")}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={topicHref(next)}
            className="rounded-full bg-lens px-4 py-2 text-sm font-semibold text-white"
          >
            {t("nextTopic")} →
          </Link>
        ) : (
          <Link
            href={`${basePath}/${topic.moduleId}`}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
          >
            {t("backToModule")}
          </Link>
        )}
      </nav>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
