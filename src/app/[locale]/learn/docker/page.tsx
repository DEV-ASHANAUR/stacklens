import { setRequestLocale, getTranslations } from "next-intl/server";
import { ModuleRoadmap } from "@/components/learn/ModuleRoadmap";
import { dockerModules } from "@/content/docker/modules";
import { getTopicsByModule } from "@/content/docker/topics";
import { t as localize } from "@/content/docker/i18n";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function DockerLearnPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("learn");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {t("dockerTitle")}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          {t("dockerSubtitle")}
        </p>
      </div>
      <ModuleRoadmap
        modules={dockerModules}
        getTopicsByModule={getTopicsByModule}
        basePath="/learn/docker"
        localize={localize}
      />
    </div>
  );
}
