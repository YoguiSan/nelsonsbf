import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Nelson Salles de Barros Filho | Engenheiro Full-Stack Sênior",
  description:
    "Engenheiro Full-Stack Sênior com foco em front-end, com experiência em seguros, comunidades empresariais e e-commerce.",
  metadataBase: new URL("https://nelsonsbf.surge.sh"),
  alternates: {
    canonical: "/pt/",
    languages: {
      en: "/",
      "pt-BR": "/pt/",
    },
  },
  openGraph: {
    title: "Nelson Salles de Barros Filho | Engenheiro Full-Stack Sênior",
    description:
      "Engenheiro Full-Stack Sênior com foco em front-end, em São Paulo, Brasil.",
    url: "https://nelsonsbf.surge.sh/pt/",
    siteName: "Nelson Salles de Barros Filho",
    locale: "pt_BR",
    type: "website",
  },
};

export default function PortugueseRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
