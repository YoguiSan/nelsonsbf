import { portfolioCopies } from "@/content/portfolio-copy";
import { getLanguagePath } from "@/content/locales";
import type { PortfolioCopy } from "@/content/portfolio-copy";
import type { SupportedLanguage } from "@/content/locales";
import * as Styles from "./style";

type Props = Readonly<{
  currentLanguage: SupportedLanguage;
  labels: PortfolioCopy;
  onLanguageChange: (language: SupportedLanguage) => void;
}>;

export function LanguageSwitch({
  currentLanguage,
  labels,
  onLanguageChange,
}: Props) {
  return (
    <Styles.Navigation aria-label={labels.language.navLabel}>
      {(["en", "pt-BR"] as const).map((language) =>
        language === currentLanguage ? (
          <Styles.Current aria-current="page" key={language}>
            {portfolioCopies[language].language.current}
          </Styles.Current>
        ) : (
          <Styles.Link
            href={getLanguagePath(language)}
            key={language}
            lang={language}
            onClick={(event) => {
              if (
                event.button !== 1 &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                onLanguageChange(language);
              }
            }}
          >
            {portfolioCopies[language].language.current}
          </Styles.Link>
        ),
      )}
    </Styles.Navigation>
  );
}
