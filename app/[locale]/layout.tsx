import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "../../i18n/config";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LighthouseMedia from "../../components/LighthouseMedia";
import NoiseOverlay from "../../components/NoiseOverlay";
import "../globals.css";

const interBody = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const spaceGroteskDisplay = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Site" });

  return (
    <html
      lang={locale}
      className={`${interBody.variable} ${spaceGroteskDisplay.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-navy-950 text-foreground font-sans relative isolate">
        <a className="skip-link" href="#main-content">{t("skip")}</a>
        <LighthouseMedia playLabel={t("playBackground")} pauseLabel={t("pauseBackground")} />
        <NoiseOverlay />
        <NextIntlClientProvider messages={null}>
          <Header locale={locale} />
          <div className="flex-1 w-full">
            {children}
          </div>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
