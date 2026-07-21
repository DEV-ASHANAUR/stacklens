import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LessonView } from "@/components/learn/LessonView";
import { getAdjacentTopics, getTopic, jsTopics } from "@/content/js/topics";
import { getModule } from "@/content/js/modules";
import { t as localize } from "@/content/js/i18n";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; moduleId: string; topicId: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    jsTopics.map((topic) => ({
      locale,
      moduleId: topic.moduleId,
      topicId: topic.id,
    })),
  );
}

export default async function TopicPage({ params }: Props) {
  const { locale, moduleId, topicId } = await params;
  setRequestLocale(locale);

  const mod = getModule(moduleId);
  const topic = getTopic(topicId);
  if (!mod || !topic || topic.moduleId !== moduleId) notFound();

  const { prev, next } = getAdjacentTopics(topicId);
  const prerequisiteTopics = topic.prerequisites
    .map((id) => getTopic(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <LessonView
      topic={topic}
      prev={prev}
      next={next}
      prerequisiteTopics={prerequisiteTopics}
      basePath="/learn/js"
      localize={localize}
    />
  );
}
