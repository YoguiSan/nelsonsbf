import type { PortfolioCopy } from "@/content/portfolio-copy";
import { SectionHeading } from "@/components/section-heading";
import * as Styles from "./style";

type Props = Readonly<{ copy: PortfolioCopy }>;

export function Experience({ copy }: Props) {
  return (
    <Styles.Section aria-labelledby="experience-heading" id="experience">
      <SectionHeading
        eyebrow={copy.experience.eyebrow}
        heading={copy.experience.heading}
        id="experience-heading"
      />
      <Styles.Timeline>
        {copy.experience.entries.map((entry) => (
          <Styles.Entry key={entry.company}>
            <Styles.Company>{entry.company}</Styles.Company>
            <Styles.Meta>{entry.meta}</Styles.Meta>
            {entry.blocks?.map((block) => (
              <div key={block.heading}>
                <Styles.BlockHeading>{block.heading}</Styles.BlockHeading>
                <ul>
                  {block.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
            {entry.summary && <p>{entry.summary}</p>}
          </Styles.Entry>
        ))}
      </Styles.Timeline>
      <Styles.Earlier>
        <strong>{copy.experience.earlierLabel}</strong>{" "}
        {copy.experience.earlier}
      </Styles.Earlier>
    </Styles.Section>
  );
}
