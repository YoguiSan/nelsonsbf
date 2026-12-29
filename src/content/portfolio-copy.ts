import englishCopy from "./englishCopy.json";
import portugueseCopy from "./portugueseCopy.json";
import type { SupportedLanguage } from "./locales";

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer Item)[]
        ? Widen<Item>[]
        : T extends object
          ? { [Key in keyof T]: Widen<T[Key]> }
          : T;

export type PortfolioCopy = Widen<typeof englishCopy>;

export const portfolioCopies: Record<SupportedLanguage, PortfolioCopy> = {
  en: englishCopy,
  "pt-BR": portugueseCopy,
};
