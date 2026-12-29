import type { PortfolioCopy } from "@/content/portfolio-copy";
import { SectionHeading } from "@/components/section-heading";
import { TagList } from "@/components/tag-list";
import type { PortfolioVariant } from "@/components/variant-selector";
import * as Styles from "./style";

type Props = Readonly<{
  copy: PortfolioCopy;
  variant: PortfolioVariant;
}>;

export function SelectedWork({ copy, variant }: Props) {
  return (
    <Styles.Section
      aria-labelledby="selected-work-heading"
      id="selected-work"
    >
      <SectionHeading
        eyebrow={copy.selectedWork.eyebrow}
        heading={copy.selectedWork.heading}
        id="selected-work-heading"
      />
      <eui-grid columns={variant === "a" ? "1" : "2"} container gap="1rem">
        {copy.cases.map((portfolioCase) => (
          <Styles.Case
            data-portfolio-case
            id={portfolioCase.id}
            key={portfolioCase.id}
          >
            <eui-card>
              <Styles.CaseContent>
                <Styles.Client>{portfolioCase.client}</Styles.Client>
                <Styles.CaseTitle>{portfolioCase.title}</Styles.CaseTitle>
                <Styles.Details>
                  <div>
                    <dt>{copy.selectedWork.challenge}</dt>
                    <dd>{portfolioCase.challenge}</dd>
                  </div>
                  <div>
                    <dt>{copy.selectedWork.role}</dt>
                    <dd>{portfolioCase.role}</dd>
                  </div>
                  <div>
                    <dt>{copy.selectedWork.delivered}</dt>
                    <dd>{portfolioCase.delivered}</dd>
                  </div>
                </Styles.Details>
                <TagList
                  label={copy.selectedWork.stack}
                  items={portfolioCase.stack}
                />
              </Styles.CaseContent>
            </eui-card>
          </Styles.Case>
        ))}
      </eui-grid>
    </Styles.Section>
  );
}
