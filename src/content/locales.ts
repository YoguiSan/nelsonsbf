export const defaultLanguage = "en";
export const supportedLanguages = [defaultLanguage, "pt-BR"] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];
export type Language = SupportedLanguage | null;

export function getLanguage(
  locale?: readonly string[],
): SupportedLanguage {
  return locale?.[0]?.toLowerCase() === "pt-br" ? "pt-BR" : defaultLanguage;
}

export function getLanguagePath(language: SupportedLanguage): string {
  return language === defaultLanguage ? "/" : "/pt-br/";
}

export function getStaticLocaleParams() {
  return supportedLanguages.map((language) => ({
    locale: language === defaultLanguage ? [] : ["pt-br"],
  }));
}
