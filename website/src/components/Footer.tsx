"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { COMPANY, RESUME_URL, kumokageUrl } from "@/lib/site";

export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/50 mandala mandala-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <span className="font-display text-xl font-semibold tracking-tight">
              Raffaele Sollecito
            </span>
            <p className="mt-2 text-sm text-muted">
              {t("tagline")}
            </p>
            <a
              href={kumokageUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:text-accent-light transition-colors"
            >
              {COMPANY.name} · kumokage.com ↗
            </a>
          </div>

          {/* Link columns: side-by-side 2-col on mobile, separate cols on md+ */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Primary Links */}
            <div className="text-sm space-y-2">
              <a href={RESUME_URL} className="block text-muted hover:text-accent transition-colors">
                {tn("resume")}
              </a>
              <a
                href={kumokageUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-muted hover:text-accent transition-colors"
              >
                {COMPANY.name} ↗
              </a>
              <Link href={`/${locale}/books/`} className="block text-muted hover:text-accent transition-colors">
                {tn("books")}
              </Link>
              <Link href={`/${locale}/case/`} className="block text-muted hover:text-accent transition-colors">
                {tn("case")}
              </Link>
              <Link href={`/${locale}/contact/`} className="block text-muted hover:text-accent transition-colors">
                {tn("contact")}
              </Link>
            </div>

            {/* Archive & Legal */}
            <div className="text-sm space-y-2">
              <Link href={`/${locale}/documents/`} className="block text-muted hover:text-accent transition-colors">
                {tn("documents")}
              </Link>
              <Link href={`/${locale}/family/`} className="block text-muted hover:text-accent transition-colors">
                {tn("family")}
              </Link>
              <Link href={`/${locale}/archive/`} className="block text-muted hover:text-accent transition-colors">
                {tn("archive")}
              </Link>
              <Link href={`/${locale}/legal/`} className="block text-muted hover:text-accent transition-colors">
                {tn("legal")}
              </Link>
            </div>
          </div>

          {/* Social & Copyright */}
          <div className="text-sm text-muted md:text-right space-y-4">
            <div className="flex gap-4 md:justify-end">
              <a
                href="https://linkedin.com/in/raffasolaries"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://github.com/Raffasolaries"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
            <div>
              <p>&copy; {year} {t("copyright")}</p>
              <p className="mt-1">{t("built_with")}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
