import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, SectionHeader } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { RESUME_URL, breadcrumbLd, kumokageUrl, pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.experience" });
  return pageMetadata({ locale, path: "experience/", title: t("title"), description: t("description") });
}

const positionKeys = [
  "kumokage",
  "aspect",
  "pwc",
  "vw",
  "itnet",
  "tantosvago",
  "keypartner",
  "memories",
] as const;

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("experience");
  const tn = await getTranslations("nav");
  const studioUrl = kumokageUrl(locale);

  return (
    <Section className="!pt-8 sm:!pt-12">
      <JsonLd data={breadcrumbLd(locale, tn("home"), tn("experience"), "experience/")} />
      <SectionHeader
        title={t("title")}
        headline={t("headline")}
        subtitle={t("subtitle")}
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <a
          href={RESUME_URL}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-border hover:border-accent/50 rounded-md text-sm font-medium transition-colors"
        >
          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" /></svg>
          {t("resume_cta")}
        </a>
        <a
          href={studioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-accent/50 bg-accent/10 hover:bg-accent hover:text-background rounded-md text-sm font-medium transition-colors"
        >
          Kumokage GmbH ↗
        </a>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-border to-transparent" />

        <div className="space-y-8 sm:space-y-12">
          {positionKeys.map((key, index) => (
            <div key={key} className="relative pl-8 md:pl-20">
              {/* Timeline dot */}
              <div
                className={`absolute left-0 md:left-8 top-1.5 w-3 h-3 rounded-full border-2 -translate-x-[5px] ${
                  index === 0
                    ? "bg-accent border-accent"
                    : "bg-background border-border"
                }`}
              />

              {/* Period badge */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="text-xs font-mono text-accent bg-accent/10 px-2.5 py-1 rounded">
                  {t(`positions.${key}.period`)}
                </span>
                <span className="text-xs text-muted">
                  {t(`positions.${key}.location`)}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold">
                {key === "kumokage" ? (
                  <a
                    href={studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {t(`positions.${key}.company`)} ↗
                  </a>
                ) : (
                  t(`positions.${key}.company`)
                )}
              </h3>
              <p className="text-accent-light text-sm font-medium mt-1">
                {t(`positions.${key}.role`)}
              </p>
              <p className="mt-3 text-muted leading-relaxed">
                {t(`positions.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
