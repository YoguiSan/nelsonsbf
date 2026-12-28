import englishCopy from "./englishCopy.json";
import portugueseCopy from "./portugueseCopy.json";
import type { Language } from "./language";

export type PortfolioCopy = typeof portugueseCopy;

export const portfolioCopies: Record<Language, PortfolioCopy> = {
  en: englishCopy,
  "pt-BR": portugueseCopy,
};
