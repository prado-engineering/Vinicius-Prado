import { getTranslations, getLocale } from "next-intl/server";
import { caseSlugs, kit, legacySlugs } from "../lib/portfolio";
import ProjectsFilter from "./ProjectsFilter";

export default async function FeaturedProjects() {
  const t = await getTranslations("Projects");
  const locale = await getLocale();
  
  const cases = await getTranslations("Cases");
  const site = await getTranslations("Site");
  const projectsData = [
    ...caseSlugs.map((slug) => ({
      key: slug,
      slug,
      title: cases(`${slug}.title`),
      description: cases(`${slug}.summary`),
      badge: cases(`${slug}.status`),
      tags: slug === "reactive-banking-harness" ? "Node.js • HTTP APIs • JSON" : "Next.js • Supabase • Gemini • MCP",
      type: slug === "reactive-banking-harness" ? "public" as const : "private" as const,
      source: slug === "reactive-banking-harness" ? kit : undefined,
    })),
    ...[legacySlugs[1], legacySlugs[2], legacySlugs[0]].map((slug, index) => {
      const key = `project${index + 1}`;
      return {
        key: slug, slug,
        title: t(`items.${key}.title`),
        description: t(`items.${key}.description`),
        tags: t(`items.${key}.tags`),
        type: "private" as const,
        badge: site("unavailable"),
      };
    }),
  ];

  const filters = {
    all: t('filters.all'),
    private: t('filters.private'),
    public: t('filters.public')
  };

  return (
    <section id="projects" className="py-24 px-6 lg:px-12 max-w-5xl mx-auto w-full">
      <h2 className="text-3xl sm:text-4xl font-bold text-navy-100 mb-12 tracking-tight text-balance">
        {t('title')}
      </h2>

      <ProjectsFilter 
        locale={locale} 
        projects={projectsData} 
        filters={filters} 
        allTechnologies={t("techAll")} emptyMessage={t("empty")} sourceLabel={site("source")}
      />
    </section>
  );
}
