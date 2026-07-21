import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="mt-auto border-t border-line/80 bg-bg-elevated/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-display text-lg font-semibold text-ink">
          {t("rights")}
        </p>
        <p className="text-sm text-ink-muted">{t("tagline")}</p>
      </div>
    </footer>
  );
}
