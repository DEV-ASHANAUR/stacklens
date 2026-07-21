import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const tracks = [
  { key: "docker", href: "/learn/docker", available: true },
  { key: "js", href: "/learn/js", available: true },
  { key: "next", href: "/learn/js", available: false },
  { key: "system", href: "/learn/js", available: false },
] as const;

export async function TrackPreview() {
  const t = await getTranslations("tracks");

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 text-ink-muted">{t("subtitle")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {tracks.map((track) => {
          const content = (
            <article
              className={cn(
                "group relative overflow-hidden rounded-[1.5rem] border border-line bg-bg-elevated p-6 transition",
                track.available
                  ? "hover:-translate-y-1 hover:border-lens/40 hover:shadow-[var(--shadow)]"
                  : "opacity-80",
              )}
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-lens/10 blur-2xl transition group-hover:bg-lens/20" />
              <div className="relative flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {t(`${track.key}.title`)}
                </h3>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    track.available
                      ? "bg-forest-soft text-forest"
                      : "bg-amber-soft text-amber",
                  )}
                >
                  {t(`${track.key}.status`)}
                </span>
              </div>
              <p className="relative mt-3 text-sm leading-relaxed text-ink-muted">
                {t(`${track.key}.desc`)}
              </p>
            </article>
          );

          return track.available ? (
            <Link key={track.key} href={track.href}>
              {content}
            </Link>
          ) : (
            <div key={track.key}>{content}</div>
          );
        })}
      </div>
    </section>
  );
}
