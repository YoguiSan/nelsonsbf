import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EthylUiRegistry } from "@/app/ethyl-ui-registry";
import { LanguageProvider } from "@/app/language-context";
import StyledComponentsRegistry from "@/app/styled-components-registry";
import {
  getLanguage,
  getLanguagePath,
  getStaticLocaleParams,
  supportedLanguages,
} from "@/content/locales";
import { portfolioCopies } from "@/content/portfolio-copy";

type LayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale?: string[] }>;
}>;

const siteUrl = "https://nelsonsbf.surge.sh";

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticLocaleParams();
}

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const language = getLanguage(locale);
  const metadata = portfolioCopies[language].metadata;
  const path = getLanguagePath(language);

  return {
    title: metadata.title,
    description: metadata.description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        supportedLanguages.map((supportedLanguage) => [
          supportedLanguage,
          getLanguagePath(supportedLanguage),
        ]),
      ),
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
    <html lang={language}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@100..900&family=Montserrat:wght@100..900&family=Nunito:wght@200..1000&family=Roboto:wght@100..900&display=swap"
        />
      </head>
      <body>
        <EthylUiRegistry />
        <StyledComponentsRegistry>
          <LanguageProvider initialLanguage={language}>
            {children}
          </LanguageProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
