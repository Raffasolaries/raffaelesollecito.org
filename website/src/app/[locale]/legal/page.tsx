import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, SectionHeader } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY, CONTACT, breadcrumbLd, kumokageUrl, pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo.legal" });
  return pageMetadata({ locale, path: "legal/", title: t("title"), description: t("description") });
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
      <dt className="text-sm font-semibold text-foreground">{label}</dt>
      <dd className="text-sm leading-relaxed text-muted">{children}</dd>
    </div>
  );
}

export default async function LegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  const tn = await getTranslations("nav");
  const studioLegalUrl = kumokageUrl(locale, "legal");

  return (
    <Section className="!pt-8 sm:!pt-12">
      <JsonLd data={breadcrumbLd(locale, tn("home"), tn("legal"), "legal/")} />
      <div className="max-w-3xl">
        <SectionHeader title={t("eyebrow")} headline={t("title")} />

        <dl className="border-b border-border">
          <Row label={t("publisher_label")}>Raffaele Sollecito</Row>
          <Row label={t("business_label")}>
            <strong className="text-foreground font-semibold">{COMPANY.name}</strong>
            <br />
            {COMPANY.address}, {t("country")}
            <br />
            <span className="font-mono text-xs text-foreground">
              UID {COMPANY.uid} · {COMPANY.registerNumber}
            </span>
          </Row>
          <Row label={t("contact_label")}>
            <a href={`mailto:${CONTACT.email}`} className="text-accent hover:text-accent-light">
              {CONTACT.email}
            </a>
            <br />
            <a href={`tel:${CONTACT.phone}`} className="text-muted hover:text-accent">
              {CONTACT.phoneDisplay}
            </a>
          </Row>
        </dl>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-bold">{t("privacy_title")}</h2>
          <p className="text-sm leading-relaxed text-muted">{t("privacy_1")}</p>
          <p className="text-sm leading-relaxed text-muted">{t("privacy_2")}</p>
          <p className="text-sm leading-relaxed text-muted">{t("privacy_3")}</p>
          <p className="text-sm leading-relaxed text-muted">
            {t("privacy_4")}{" "}
            <a href={`mailto:${CONTACT.email}`} className="text-accent hover:text-accent-light">
              {CONTACT.email}
            </a>
          </p>
        </section>

        <section className="mt-8 space-y-2">
          <h2 className="text-xl font-bold">{t("consulting_title")}</h2>
          <p className="text-sm leading-relaxed text-muted">
            {t("consulting_text")}{" "}
            <a href={studioLegalUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
              kumokage.com/{locale}/legal ↗
            </a>
          </p>
        </section>

        <p className="mt-10 font-mono text-xs text-muted">{t("updated")}</p>
      </div>
    </Section>
  );
}
