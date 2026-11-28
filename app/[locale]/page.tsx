import About from "../../components/About";
import Experience from "../../components/Experience";
import Education from "../../components/Education";
import CertificationsGrid from "../../components/CertificationsGrid";
import FeaturedProjects from "../../components/FeaturedProjects";
import AnimatedHero from "../../components/AnimatedHero";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { portfolioMetadata, upworkProfile } from "../../lib/portfolio";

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

  return (
    <main className="flex flex-col w-full selection:bg-navy-800 selection:text-navy-100 pb-24 pt-16" id="main-content" tabIndex={-1}>
      <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-12 py-20 overflow-hidden" aria-labelledby="home-title">
        <div className="relative z-10 max-w-5xl mx-auto w-full">
        <AnimatedHero translations={{
          badge: "Vinicius Prado · Python · Java · AWS · APIs",
          headline: t("headline"),
          bio: t("description"),
          buttons: { projects: t("viewProjects"), services: t("viewServices") },
          highlights: ["connect", "automate", "validate"].map((step) => ({
            title: t(`workflow.${step}.title`),
            description: t(`workflow.${step}.body`),
          })),
        }} />
        </div>
      </section>

      <About />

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

      <Experience />
      <Education />
      <CertificationsGrid />
      <FeaturedProjects />

      <section className="site-section site-shell" id="contact">
        <div className="contact-panel">
          <h2>{t("contact")}</h2>
          <p>{t("contactBody")}</p>
          {upworkProfile && <div className="actions"><a className="button primary" href={upworkProfile}>{t("upworkCTA")}</a></div>}
        </div>
      </section>
    </main>
  );
}
