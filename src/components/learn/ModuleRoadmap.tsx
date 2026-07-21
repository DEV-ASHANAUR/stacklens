import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

type LocaleText = { bn: string; en: string };

type RoadmapModule = {
  id: string;
  order: number;
  title: LocaleText;
  description: LocaleText;
  animationTheme: LocaleText;
  estimatedHours: number;
  topicIds: string[];
  status: "available" | "coming-soon";
};

type RoadmapTopic = {
  id: string;
};

type Props = {
  modules: RoadmapModule[];
  getTopicsByModule: (moduleId: string) => RoadmapTopic[];
  basePath: "/learn/js" | "/learn/docker";
  localize: (text: LocaleText, locale: Locale) => string;
};

export async function ModuleRoadmap({
  modules,
  getTopicsByModule,
  basePath,
  localize,
}: Props) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("learn");

  return (
    <div id="roadmap" className="space-y-4">
      {modules.map((mod) => {
        const topics = getTopicsByModule(mod.id);
        const available = mod.status === "available";
        const plannedCount = mod.topicIds.length;

        return (
          <article
            key={mod.id}
            className={cn(
              "rounded-[1.5rem] border border-line bg-bg-elevated p-5 sm:p-6",
              !available && "opacity-75",
            )}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lens-deep">
                  {t("modules")} {mod.order}
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold text-ink">
                  {localize(mod.title, locale)}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {localize(mod.description, locale)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-lens-soft px-3 py-1 text-xs font-semibold text-lens-deep">
                  {mod.estimatedHours} {t("hours")}
                </span>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    available
                      ? "bg-forest-soft text-forest"
                      : "bg-amber-soft text-amber",
                  )}
                >
                  {available
                    ? `${topics.length} ${t("topics")}`
                    : plannedCount > 0
                      ? `${plannedCount} ${t("topics")} · ${t("comingSoon")}`
                      : t("comingSoon")}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-ink">
              <span className="font-semibold">{t("visualFlow")}:</span>{" "}
              {localize(mod.animationTheme, locale)}
            </p>

            {available ? (
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`${basePath}/${mod.id}`}
                  className="rounded-full bg-lens px-5 py-2.5 text-sm font-semibold text-white"
                >
                  {t("startModule")}
                </Link>
                {topics[0] && (
                  <Link
                    href={`${basePath}/${mod.id}/${topics[0].id}`}
                    className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink"
                  >
                    {t("continue")}
                  </Link>
                )}
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
