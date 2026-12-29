import type { SupportedLanguage } from "@/content/locales";
import * as Styles from "./style";

export const portfolioVariants = ["a", "b", "c"] as const;
export type PortfolioVariant = (typeof portfolioVariants)[number];

const variantNames: Record<
  SupportedLanguage,
  Record<PortfolioVariant, string>
> = {
  en: {
    a: "A · Editorial light",
    b: "B · Dark technical",
    c: "C · Sticky identity",
  },
  "pt-BR": {
    a: "A · Editorial claro",
    b: "B · Técnico escuro",
    c: "C · Identidade fixa",
  },
};

type Props = Readonly<{
  label: string;
  language: SupportedLanguage;
  value: PortfolioVariant;
  onChange: (variant: PortfolioVariant) => void;
}>;

export function VariantSelector({
  label,
  language,
  value,
  onChange,
}: Props) {
  return (
    <Styles.Label>
      {label}
      <Styles.Select
        onChange={(event) => {
          const nextVariant = portfolioVariants.find(
            (variant) => variant === event.currentTarget.value,
          );
          if (nextVariant) {
            onChange(nextVariant);
          }
        }}
        value={value}
      >
        {portfolioVariants.map((variant) => (
          <option key={variant} value={variant}>
            {variantNames[language][variant]}
          </option>
        ))}
      </Styles.Select>
    </Styles.Label>
  );
}
