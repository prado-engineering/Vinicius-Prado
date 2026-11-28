import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "../../i18n/config";
import LighthouseMedia from "../../components/LighthouseMedia";
import NoiseOverlay from "../../components/NoiseOverlay";
import LocaleSwitcher from "../../components/LocaleSwitcher";
import { github, linkedin } from "../../lib/portfolio";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Site" });

  return (
    <html lang={locale} className="dark">
      <body className="isolate bg-navy-950 text-navy-200 antialiased">
        <LighthouseMedia />
        <NoiseOverlay />
        <a className="skip-link" href="#main-content">{t("skip")}</a>
        <header className="site-header">
          <div className="site-shell header-inner">
            <Link className="brand" href={`/${locale}/`}>
              <span className="brand-mark" aria-hidden="true">P</span>
              Prado Engineering
            </Link>
            <nav className="main-nav" aria-label={t("navigation")}>
              {["services", "projects", "experience", "contact"].map((item) => (
                <Link key={item} href={`/${locale}/#${item}`}>{t(item)}</Link>
              ))}
            </nav>
            <LocaleSwitcher currentLocale={locale} label={t("languages")} />
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="site-shell footer-inner">
            <span>© 2026 Vinicius Prado</span>
            <div><a href={github}>GitHub</a><a href={linkedin}>LinkedIn</a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
