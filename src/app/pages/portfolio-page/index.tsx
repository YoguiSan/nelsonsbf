"use client";

import { useEffect, useState } from "react";
import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { ContactLinks } from "@/components/contact-links";
import { ContactSection } from "@/components/contact-section";
import { Experience } from "@/components/experience";
import { Identity } from "@/components/identity";
import { LanguageSwitch } from "@/components/language-switch";
import { SectionNavigation } from "@/components/section-navigation";
import { SelectedWork } from "@/components/selected-work";
import {
  portfolioVariants,
  VariantSelector,
  type PortfolioVariant,
} from "@/components/variant-selector";
import { useLanguage } from "@/app/language-context";
import { portfolioCopies } from "@/content/portfolio-copy";
import type { SupportedLanguage } from "@/content/locales";
import * as Styles from "./style";

export function PortfolioPage() {
  const { language, setLanguage } = useLanguage();
  const [variant, setVariant] = useState<PortfolioVariant>("a");
  const [showRandomLayoutToast, setShowRandomLayoutToast] = useState(false);

  useEffect(() => {
    const shouldRandomize =
      new URLSearchParams(window.location.search).get("RANDOM_LAYOUT") ===
      "true";
    if (!shouldRandomize) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      const randomIndex = Math.floor(Math.random() * portfolioVariants.length);
      setVariant(portfolioVariants[randomIndex]);
      setShowRandomLayoutToast(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const currentLanguage: SupportedLanguage = language === "en" ? "en" : "pt-BR";
  const copy = portfolioCopies[currentLanguage];
  const variantLabel =
    currentLanguage === "en"
      ? "Try out other layout variations"
      : "Experimente outras variações de layout";
  const links = copy.navigation.links;

  return (
    <>
      <Styles.GlobalStyles />
      <Styles.Page data-portfolio-page data-variant={variant}>
        <Styles.SkipLink href="#portfolio-main">
          {currentLanguage === "en"
            ? "Skip to content"
            : "Pular para o conteúdo"}
        </Styles.SkipLink>

        <Styles.IdentityColumn>
          <Identity copy={copy} />
          {variant === "c" && (
            <Styles.Sidebar>
              <ContactLinks />
              <SectionNavigation label={copy.navigation.label} links={links} />
              <VariantSelector
                label={variantLabel}
                language={currentLanguage}
                onChange={setVariant}
                value={variant}
              />
              <LanguageSwitch
                currentLanguage={currentLanguage}
                labels={copy}
                onLanguageChange={setLanguage}
              />
            </Styles.Sidebar>
          )}
        </Styles.IdentityColumn>

        <Styles.Content>
          {variant !== "c" && (
            <Styles.TopControls>
              <SectionNavigation label={copy.navigation.label} links={links} />
              <Styles.Switches>
                <VariantSelector
                  label={variantLabel}
                  language={currentLanguage}
                  onChange={setVariant}
                  value={variant}
                />
                <LanguageSwitch
                  currentLanguage={currentLanguage}
                  labels={copy}
                  onLanguageChange={setLanguage}
                />
              </Styles.Switches>
            </Styles.TopControls>
          )}

          <Styles.Main id="portfolio-main">
            <SelectedWork copy={copy} variant={variant} />
            <Experience copy={copy} />
            <Capabilities copy={copy} />
            <About copy={copy} />
            <ContactSection copy={copy} />
          </Styles.Main>

          <Styles.Footer>
            <a href="#portfolio-main">
              {currentLanguage === "en" ? "Back to top" : "Voltar ao topo"}
            </a>
            {showRandomLayoutToast && (
              <eui-toast
                type="info"
                text={
                  currentLanguage === "en"
                    ? "Random layout variation applied! Enjoy!"
                    : "Variação de layout aleatória aplicada! Aproveite!"
                }
                timeout="5000"
              />
            )}
          </Styles.Footer>
        </Styles.Content>
      </Styles.Page>
    </>
  );
}
