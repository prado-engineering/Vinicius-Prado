import type { Metadata } from "next";
import { locales } from "../i18n/config";

export const github = "https://github.com/prado-x";
export const linkedin = "https://www.linkedin.com/in/vinicius-prado-259388100";
export const kit = "https://github.com/prado-x/reactive-banking-harness/tree/main/aionevt-kit-1.0";
export const liveSite = "https://prado-engineering.github.io/Vinicius-Prado";

export const caseSlugs = ["reactive-banking-harness", "english-brain"] as const;
export const legacySlugs = ["data-platform", "crq-portal", "first-responder"] as const;

export function canonicalUrl(locale: string, path = "") {
  return `${liveSite}/${locale}/${path}`;
}

export function portfolioMetadata(locale: string, title: string, description: string, path = ""): Metadata {
  const canonical = canonicalUrl(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries([...locales.map((language) => [language, canonicalUrl(language, path)]), ["x-default", canonicalUrl("en", path)]]),
    },
    openGraph: { title, description, url: canonical, type: "website", siteName: "Prado Engineering" },
  };
}

const configuredUpworkProfile = process.env.NEXT_PUBLIC_UPWORK_PROFILE_URL?.trim();
export const upworkProfile = configuredUpworkProfile &&
  /^https:\/\/www\.upwork\.com\/freelancers\/[\w~%.-]+\/?$/.test(configuredUpworkProfile)
  ? configuredUpworkProfile
  : undefined;
