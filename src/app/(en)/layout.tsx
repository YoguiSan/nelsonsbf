import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Nelson Salles de Barros Filho | Senior Full-Stack Developer",
  description:
    "Senior Full-Stack Developer with a frontend focus, building web applications across insurance, enterprise communities and e-commerce.",
  metadataBase: new URL("https://nelsonsbf.surge.sh"),
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "pt-BR": "/pt/",
    },
  },
  openGraph: {
    title: "Nelson Salles de Barros Filho | Senior Full-Stack Developer",
    description:
      "Senior Full-Stack Developer with a frontend focus, based in São Paulo, Brazil.",
    url: "https://nelsonsbf.surge.sh/",
    siteName: "Nelson Salles de Barros Filho",
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
