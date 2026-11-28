import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { caseSlugs, github, linkedin, portfolioMetadata } from "../../lib/portfolio";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Site" });
  return portfolioMetadata(locale, t("title"), t("description"));
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Site" });
  const projects = await getTranslations({ locale, namespace: "Cases" });

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero site-shell" aria-labelledby="home-title">
        <div>
          <p className="eyebrow">Vinicius Prado</p>
          <h1 id="home-title">{t("headline")}</h1>
          <p className="hero-stack">Python · Java · AWS · APIs</p>
          <p className="hero-intro">{t("description")}</p>
          <div className="actions">
            <a className="button primary" href="#projects">{t("viewProjects")}</a>
            <a className="button" href="#services">{t("viewServices")}</a>
          </div>
        </div>
        <aside className="workflow" aria-label={t("delivery")}>
          <p className="eyebrow">{t("delivery")}</p>
          <ol>
            {["connect", "automate", "validate"].map((step) => (
              <li key={step}><strong>{t(`workflow.${step}.title`)}</strong><span>{t(`workflow.${step}.body`)}</span></li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="site-section site-shell" id="services">
        <h2>{t("services")}</h2>
        <div className="card-grid">
          {["integration", "ai", "reliability"].map((service) => (
            <article className="portfolio-card" key={service}>
              <h3>{t(`offers.${service}.title`)}</h3>
              <p>{t(`offers.${service}.body`)}</p>
              <p className="card-note">{t(`offers.${service}.output`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-section site-shell" id="projects">
        <h2>{t("projects")}</h2>
        <p className="section-intro">{t("portfolioIntro")}</p>
        <h3 id="case-studies" className="case-heading">{t("caseStudies")}</h3>
        <div className="card-grid case-grid">
          {caseSlugs.map((slug) => (
            <article className="portfolio-card case-card" key={slug}>
              <p className="eyebrow">{projects(`${slug}.status`)}</p>
              <h4><Link href={`/${locale}/projects/${slug}/`}>{projects(`${slug}.title`)}</Link></h4>
              <p>{projects(`${slug}.summary`)}</p>
              <Link className="text-link" href={`/${locale}/projects/${slug}/`}>{t("viewCase")}</Link>
            </article>
          ))}
        </div>
      </section>

      <div className="site-section site-shell split-section">
        <section id="about">
          <h2>{t("about")}</h2>
          <p>{t("bio")}</p>
        </section>
        <section id="expertise">
          <h2>{t("expertise")}</h2>
          <ul className="expertise-list">
            {["backend", "automation", "quality"].map((item) => <li key={item}>{t(`skills.${item}`)}</li>)}
          </ul>
        </section>
      </div>

      <div className="site-section site-shell split-section">
        <section id="experience">
          <h2>{t("experience")}</h2>
          {["Itau", "Wipro", "RSI"].map((employer) => (
            <article className="experience-entry" key={employer}>
              <h3>{t(`roles.${employer}.name`)}</h3><p>{t(`roles.${employer}.body`)}</p>
            </article>
          ))}
        </section>
        <section id="education">
          <h2>{t("education")}</h2>
          <article className="experience-entry"><h3>{t("degree")}</h3></article>
        </section>
      </div>

      <section className="site-section site-shell" id="contact">
        <div className="contact-panel">
          <h2>{t("contact")}</h2>
          <p>{t("contactBody")}</p>
          <div className="actions"><a className="button primary" href={github}>GitHub</a><a className="button" href={linkedin}>LinkedIn</a></div>
        </div>
      </section>
    </main>
  );
}
