import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/app/language-context";
import { getLanguage } from "@/content/language";
import { portfolioCopies } from "@/content/portfolio-copy";
import "../globals.css";

type LayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale?: string[] }>;
}>;

const siteUrl = "https://nelsonsbf.surge.sh";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: [] }, { locale: ["en"] }];
}

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const language = getLanguage(locale);
  const metadata = portfolioCopies[language].metadata;
  const path = language === "en" ? "/en/" : "/";

  return {
    title: metadata.title,
    description: metadata.description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path,
      languages: {
        en: "/en/",
        "pt-BR": "/",
      },
    },
    openGraph: {
      title: metadata.title,
      description: metadata.openGraphDescription,
      url: `${siteUrl}${path}`,
      siteName: "Nelson Salles de Barros Filho",
      locale: metadata.openGraphLocale,
      type: "website",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const language = getLanguage(locale);

  return (
    <html lang={language === "en" ? "en" : "pt-BR"}>
      <body>
        <LanguageProvider initialLanguage={language}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
