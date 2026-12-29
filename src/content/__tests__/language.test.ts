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
  [undefined, defaultLanguage],
  [[], defaultLanguage],
  [["en"], "en"],
  [["unknown"], defaultLanguage],
];

describe("getLanguage", () => {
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
