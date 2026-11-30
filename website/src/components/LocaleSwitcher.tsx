"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales, localeNames, type Locale } from "@/i18n/config";

/** Text-only EN · IT · DE switcher (no country flags — Switzerland has four official languages). */
export function LocaleSwitcher() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const currentLocale = segments[1] as Locale;

  return (
    <nav aria-label="Language" className="flex items-center gap-0.5 sm:gap-1 font-mono text-xs font-medium">
      {locales.map((locale, i) => {
        const active = locale === currentLocale;
        const targetPath = active
          ? pathname
          : ["", locale, ...segments.slice(2)].join("/") || `/${locale}/`;
        return (
          <span key={locale} className="flex items-center gap-0.5 sm:gap-1">
            {i > 0 ? (
              <span aria-hidden="true" className="text-border">
                ·
              </span>
            ) : null}
            <Link
              href={targetPath}
              hrefLang={locale}
              lang={locale}
              aria-current={active ? "page" : undefined}
              title={localeNames[locale]}
              className={`rounded px-1 sm:px-1.5 py-1 tracking-wider transition-colors ${
                active
                  ? "text-foreground underline decoration-accent decoration-2 underline-offset-4"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {locale.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
