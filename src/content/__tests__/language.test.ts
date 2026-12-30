import { describe, expect, it } from "@jest/globals";
import {
  defaultLanguage,
  getLanguage,
  getLanguagePath,
  getStaticLocaleParams,
  supportedLanguages,
  type SupportedLanguage,
} from "@/content/locales";

const localeCases: [string[] | undefined, SupportedLanguage][] = [
  [undefined, "en"],
  [[], "en"],
  [["pt-br"], "pt-BR"],
  [["unknown"], defaultLanguage],
];

describe("getLanguage", () => {
  it("uses English at the root and Brazilian Portuguese at /pt-br/", () => {
    expect(defaultLanguage).toBe("en");
    expect(getLanguagePath("en")).toBe("/");
    expect(getLanguagePath("pt-BR")).toBe("/pt-br/");
  });

  it.each(localeCases)("returns %s locale as %s", (locale, expected) => {
    expect(getLanguage(locale)).toBe(expected);
  });

  it.each(supportedLanguages)("maps %s to its route and static params", (language) => {
    const path = getLanguagePath(language);
    const locale = path === "/" ? [] : path.slice(1, -1).split("/");

    expect(getLanguage(locale)).toBe(language);
    expect(
      getStaticLocaleParams().map(({ locale: staticLocale }) =>
        getLanguage(staticLocale),
      ),
    ).toEqual(supportedLanguages);
  });
});
