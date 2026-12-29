export const defaultLanguage = "pt-BR";
export const supportedLanguages = [defaultLanguage, "en"] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];
export type Language = SupportedLanguage | null;

export function getLanguage(
  locale?: readonly string[],
): SupportedLanguage {
  return (
    supportedLanguages.find((language) => language === locale?.[0]) ??
    defaultLanguage
  );
}

export function getLanguagePath(language: SupportedLanguage): string {
  return language === defaultLanguage ? "/" : `/${language}/`;
}

export function getStaticLocaleParams() {
  return supportedLanguages.map((language) => ({
    locale: language === defaultLanguage ? [] : [language],
  }));
}
