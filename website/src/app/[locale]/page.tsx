import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/Section";
import { CERTS, CREDLY_PROFILE, badgeUrl } from "@/lib/certs";
import { COMPANY, RESUME_URL, kumokageUrl, pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.home" });
  return {
    ...pageMetadata({ locale, path: "", title: t("title"), description: t("description"), type: "profile" }),
    // Home title must not use the "%s · Raffaele Sollecito" template (would duplicate the name).
    title: { absolute: t("title") },
  };
}

const featuredWork = ["gaming", "iot", "fintech"] as const;

const serviceIcons: Record<string, string> = {
  landing: "M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4",
  security: "M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3zm0 5v5m0 3h.01",
  platforms: "M4 6h16v5H4zM4 13h16v5H4zM8 8.5h.01M8 15.5h.01",
  ai: "M12 3v3m0 12v3M5 12H2m20 0h-3M7 7l-2-2m14 0l-2 2M7 17l-2 2m14 0l-2-2M12 8a4 4 0 100 8 4 4 0 000-8z",
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const studioUrl = kumokageUrl(locale);
  const studioTrustUrl = kumokageUrl(locale, "trust");

  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative overflow-x-clip lg:min-h-[calc(100svh-4rem)] lg:max-h-[920px] lg:flex lg:items-center mandala">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:py-16 relative w-full">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-3">
              <p className="text-accent font-mono text-xs sm:text-sm tracking-widest uppercase mb-3 sm:mb-5 animate-fade-up">
                {t("hero.eyebrow")}
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] animate-fade-up" style={{ animationDelay: "0.1s" }}>
                {t("hero.name")}
              </h1>
              <p className="mt-4 sm:mt-6 text-xl sm:text-2xl lg:text-3xl font-light leading-snug text-foreground/90 max-w-2xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
                {t("hero.title")}
              </p>
              <p className="mt-4 sm:mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-xl animate-fade-up" style={{ animationDelay: "0.3s" }}>
                {t("hero.subtitle")}
              </p>

              <div className="mt-7 sm:mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.4s" }}>
                <Link href={`/${locale}/projects/`} className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 bg-foreground text-background hover:bg-accent font-medium text-sm sm:text-base rounded-md transition-colors">
                  {t("hero.cta_work")}
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
                <a
                  href={studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 border border-accent/60 bg-accent/10 hover:bg-accent hover:text-background text-foreground font-medium text-sm sm:text-base rounded-md transition-colors"
                >
                  {COMPANY.name} ↗
                </a>
                <a href={RESUME_URL} className="inline-flex items-center px-4 sm:px-5 py-2.5 sm:py-3 border border-border hover:border-accent text-foreground font-medium text-sm sm:text-base rounded-md transition-colors">
                  <svg className="mr-2 w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" /></svg>
                  {t("hero.cta_resume")}
                </a>
              </div>

              <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-2.5 sm:gap-x-6 text-sm text-muted animate-fade-up" style={{ animationDelay: "0.5s" }}>
                <span className="inline-flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span>{t("hero.location")}</span>
                </span>
                <a
                  href={studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-accent transition-colors"
                >
                  <span className="h-1.5 w-1.5 mt-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  <span>{t("hero.availability")} ↗</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 animate-fade-up" style={{ animationDelay: "0.5s" }}>
              <picture>
                <source srcSet="/images/raffaele-3.webp" type="image/webp" />
                <img
                  src="/images/raffaele-3.jpg"
                  alt="Raffaele Sollecito, Principal Cloud Solutions Architect"
                  width={1280}
                  height={853}
                  fetchPriority="high"
                  className="w-full max-w-xs sm:max-w-sm lg:max-w-none mx-auto lg:mx-0 rounded-2xl border border-border object-cover aspect-[4/3] lg:aspect-[4/5]"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Verified credentials ───────────────── */}
      <Section className="bg-surface/30 !py-8 sm:!py-10">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
          <div className="md:w-56 shrink-0">
            <p className="text-accent text-xs font-mono tracking-widest uppercase">{t("home.certs_title")}</p>
            <a href={CREDLY_PROFILE} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-muted hover:text-accent transition-colors">
              {t("home.certs_note")} ↗
            </a>
          </div>
          <ul className="flex flex-wrap gap-2">
            {CERTS.map((c) => (
              <li key={c.badgeId}>
                <a
                  href={badgeUrl(c)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={c.name}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm transition-colors ${
                    c.level === "professional" || c.level === "specialty"
                      ? "border-accent/50 bg-accent/10 text-foreground hover:bg-accent/20"
                      : "border-border bg-surface text-muted hover:text-foreground hover:border-accent/40"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${c.level === "professional" || c.level === "specialty" ? "bg-accent" : "bg-muted"}`} aria-hidden="true" />
                  {c.short}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ───────────────── What I do ───────────────── */}
      <Section>
        <SectionHeader title={t("home.services_title")} headline={t("home.services_headline")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {(["landing", "security", "platforms", "ai"] as const).map((key) => (
            <div key={key} className="p-5 sm:p-7 bg-surface rounded-lg border border-border hover:border-accent/30 transition-all">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-accent/10 flex items-center justify-center mb-4 sm:mb-5">
                <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d={serviceIcons[key]} /></svg>
              </div>
              <h3 className="text-base sm:text-lg font-semibold">{t(`home.services.${key}.title`)}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{t(`home.services.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ───────────────── Recent engagements ───────────────── */}
      <Section className="bg-surface/30">
        <SectionHeader title={t("home.work_title")} headline={t("home.work_headline")} />
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {featuredWork.map((key) => (
            <article key={key} className="group flex flex-col p-5 sm:p-7 bg-surface rounded-lg border border-border hover:border-accent/30 transition-all">
              <span className="self-start text-xs font-mono text-accent bg-accent/10 px-2.5 py-1 rounded">{t(`projects.items.${key}.period`)}</span>
              <h3 className="mt-3.5 sm:mt-4 text-lg font-bold leading-snug group-hover:text-accent transition-colors">{t(`projects.items.${key}.title`)}</h3>
              <p className="mt-1 text-sm text-accent-light">{t(`projects.items.${key}.client`)}</p>
              <p className="mt-3 sm:mt-4 text-sm text-muted leading-relaxed line-clamp-6">{t(`projects.items.${key}.description`)}</p>
            </article>
          ))}
        </div>
        <div className="mt-7 sm:mt-10">
          <Link href={`/${locale}/projects/`} className="inline-flex items-center text-accent hover:text-accent-light font-medium">
            {t("home.work_cta")}
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </Section>

      {/* ───────────────── Stats + career strip ───────────────── */}
      <Section className="!py-10 sm:!py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {(["engineering", "aws", "certs", "sme"] as const).map((key) => (
            <div key={key} className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-semibold text-foreground">{t(`about.stats.${key}`)}</div>
              <div className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted">{t(`about.stats.${key}_label`)}</div>
            </div>
          ))}
        </div>
        <p className="mt-8 sm:mt-10 text-center text-sm text-muted leading-relaxed">
          <span className="block sm:inline font-mono text-xs uppercase tracking-widest text-accent sm:mr-3 mb-1 sm:mb-0">{t("home.trusted_title")}</span>
          {t("home.trusted_text")}{" "}
          <Link href={`/${locale}/experience/`} className="text-accent hover:underline whitespace-nowrap">{t("nav.experience")} →</Link>
        </p>
      </Section>

      {/* ───────────────── Kumokage GmbH bridge ───────────────── */}
      <Section className="bg-surface/30 !py-10 sm:!py-14">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10 grid lg:grid-cols-[1.5fr_auto] gap-6 lg:gap-8 items-center">
          <div>
            <p className="text-accent font-mono text-xs tracking-widest uppercase">{t("home.kumokage_eyebrow")}</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">{t("home.kumokage_title")}</h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">{t("home.kumokage_text")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 bg-foreground text-background hover:bg-accent font-medium text-sm rounded-md transition-colors"
              >
                {t("home.kumokage_cta")} ↗
              </a>
              <a
                href={studioTrustUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 border border-border hover:border-accent text-sm font-medium rounded-md transition-colors"
              >
                {t("home.kumokage_trust")} ↗
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              src="/kumokage-mark-dark.svg"
              alt="Kumokage GmbH crest"
              width={1448}
              height={913}
              loading="lazy"
              className="hidden dark:block w-32 sm:w-44 h-auto"
            />
            <img
              src="/kumokage-mark.svg"
              alt="Kumokage GmbH crest"
              width={1448}
              height={913}
              loading="lazy"
              className="block dark:hidden w-32 sm:w-44 h-auto"
            />
          </div>
        </div>
      </Section>

      {/* ───────────────── Beyond the cloud ───────────────── */}
      <Section>
        <SectionHeader title={t("home.beyond_title")} headline={t("home.beyond_headline")} />
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <Link href={`/${locale}/books/`} className="group flex gap-4 sm:gap-6 p-5 sm:p-7 bg-surface rounded-lg border border-border hover:border-accent/30 transition-all">
            <img src="/images/honor-bound-cover.jpg" alt="Honor Bound book cover" width={678} height={1024} loading="lazy" className="w-16 sm:w-20 h-auto rounded shadow-lg border border-border shrink-0 self-start" />
            <div>
              <h3 className="text-base sm:text-lg font-semibold group-hover:text-accent transition-colors">{t("home.beyond_books_title")}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{t("home.beyond_books_text")}</p>
              <span className="mt-3.5 inline-block text-sm text-accent">{t("common.read_more")} →</span>
            </div>
          </Link>
          <Link href={`/${locale}/case/`} className="group p-5 sm:p-7 bg-surface rounded-lg border border-border hover:border-accent/30 transition-all">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-accent/10 flex items-center justify-center mb-4 sm:mb-5">
              <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
            </div>
            <h3 className="text-base sm:text-lg font-semibold group-hover:text-accent transition-colors">{t("home.beyond_case_title")}</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{t("home.beyond_case_text")}</p>
            <span className="mt-3.5 inline-block text-sm text-accent">{t("common.read_more")} →</span>
          </Link>
        </div>
      </Section>

      {/* ───────────────── CTA ───────────────── */}
      <Section className="bg-surface/30 !py-10 sm:!py-16">
        <div className="rounded-2xl border border-border bg-surface p-7 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">{t("home.cta_title")}</h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">{t("home.cta_text")}</p>
          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`/${locale}/contact/`} className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 bg-foreground text-background hover:bg-accent font-medium text-sm sm:text-base rounded-md transition-colors">{t("home.cta_button")}</Link>
            <a href={studioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 border border-accent/60 hover:bg-accent hover:text-background font-medium text-sm sm:text-base rounded-md transition-colors">{t("home.cta_kumokage")} ↗</a>
            <a href={RESUME_URL} className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 border border-border hover:border-accent font-medium text-sm sm:text-base rounded-md transition-colors">{t("hero.cta_resume")}</a>
          </div>
        </div>
      </Section>
    </>
  );
}
