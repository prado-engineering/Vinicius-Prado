"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "../i18n/config";

const languageNames: Record<string, string> = {
  en: "English",
  pt: "Português",
  es: "Español",
};

export default function LocaleSwitcher({ currentLocale, label = "Languages" }: {
  currentLocale: string;
  label?: string;
}) {
  const pathname = usePathname();
  const currentPath = pathname.split("/").slice(2).filter(Boolean).join("/");

  return (
    <nav className="language-nav" aria-label={label}>
      {locales.map((locale) => (
        <Link key={locale} href={`/${locale}/${currentPath ? `${currentPath}/` : ""}`}
          hrefLang={locale} lang={locale} aria-label={`${locale.toUpperCase()} · ${languageNames[locale]}`}
          aria-current={locale === currentLocale ? "page" : undefined}>
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
