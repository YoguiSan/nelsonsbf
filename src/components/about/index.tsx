import type { PortfolioCopy } from "@/content/portfolio-copy";
import { SectionHeading } from "@/components/section-heading";
import * as Styles from "./style";

type Props = Readonly<{ copy: PortfolioCopy }>;

export function About({ copy }: Props) {
  return (
    <Styles.Section aria-labelledby="about-heading" id="about">
      <SectionHeading
        eyebrow={copy.about.eyebrow}
        heading={copy.about.heading}
        id="about-heading"
      />
      <Styles.Description>{copy.about.description}</Styles.Description>
      <Styles.Education>{copy.about.education}</Styles.Education>
    </Styles.Section>
  );
}
