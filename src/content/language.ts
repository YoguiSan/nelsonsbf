export type Language = "en" | "pt-BR" | null;

export function getLanguage(locale?: string[]): Language {
  return (locale?.[0] || "pt-BR") as string as Language;
}
