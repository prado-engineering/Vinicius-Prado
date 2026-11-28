import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import PortfolioDiagram from "../../../../components/PortfolioDiagram";
import { locales } from "../../../../i18n/config";
import { caseSlugs, kit, legacySlugs, portfolioMetadata } from "../../../../lib/portfolio";

type Props = { params: Promise<{ slug: string; locale: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => [...caseSlugs, ...legacySlugs].map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props) {
  const { slug, locale } = await params;
  const t = await getTranslations({ locale, namespace: "Site" });
  if (legacySlugs.some((entry) => entry === slug)) {
    return { title: t("unavailable"), robots: { index: false, follow: true } };
  }
  if (!caseSlugs.some((entry) => entry === slug)) notFound();
  const project = await getTranslations({ locale, namespace: `Cases.${slug}` });
  return portfolioMetadata(locale, `${project("title")} | Vinicius Prado`, project("summary"), `projects/${slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Site" });
  const back = <Link className="text-link" href={`/${locale}/#projects`}>{t("back")}</Link>;

  if (legacySlugs.some((entry) => entry === slug)) {
    return <main className="site-shell detail-page" id="main-content" tabIndex={-1}>{back}<h1>{t("unavailable")}</h1></main>;
  }
  if (!caseSlugs.some((entry) => entry === slug)) notFound();

  const project = await getTranslations({ locale, namespace: `Cases.${slug}` });
  const isKit = slug === "reactive-banking-harness";

  return (
    <main className="site-shell detail-page" id="main-content" tabIndex={-1}>
      {back}
      <header>
        <p className="eyebrow">{project("status")}</p>
        <h1>{project("title")}</h1>
        <p className="hero-intro">{project("summary")}</p>
      </header>
      <div className="card-grid detail-grid">
        {["problem", "solution", "evidence", "limits"].map((field) => (
          <section className="portfolio-card" key={field}>
            <h2>{t(field)}</h2><p>{project(field)}</p>
          </section>
        ))}
      </div>
      <section className="portfolio-card architecture-card">
        <h2>{t("architecture")}</h2>
        <p>{project("flow")}</p>
        <PortfolioDiagram chart={project("diagram")} label={t("showDiagram")} />
      </section>
      {isKit && <section className="portfolio-card architecture-card">
        <h2>{t("run")}</h2>
        <p>{project("setup")}</p>
        <pre><code>{`cd aionevt-kit-1.0
node scripts/verify-manifest.mjs
node --test tests/core.test.mjs
node scripts/reproduce.mjs --approve-local`}</code></pre>
        <a className="text-link" href={kit}>{t("source")}</a>
      </section>}
    </main>
  );
}
