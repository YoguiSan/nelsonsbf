import type { PortfolioCopy } from "@/content/portfolio-copy";
import { SectionHeading } from "@/components/section-heading";
import { TagList } from "@/components/tag-list";
import * as Styles from "./style";

type Props = Readonly<{ copy: PortfolioCopy }>;

export function Capabilities({ copy }: Props) {
  return (
    <Styles.Section aria-labelledby="capabilities-heading" id="capabilities">
      <SectionHeading
        eyebrow={copy.capabilities.eyebrow}
        heading={copy.capabilities.heading}
        id="capabilities-heading"
      />
      <Styles.List>
        {copy.capabilities.groups.map((group) => (
          <Styles.Group key={group.title}>
            <Styles.Title>{group.title}</Styles.Title>
            <p>{group.description}</p>
            {group.relatedWork && (
              <Styles.RelatedWork>
                {copy.capabilities.relatedWorkLabel}:{" "}
                {group.relatedWork.map((link, index) => (
                  <span key={link.href}>
                    {index > 0 && ", "}
                    <a href={link.href}>{link.label}</a>
                  </span>
                ))}
              </Styles.RelatedWork>
            )}
          </Styles.Group>
        ))}
      </Styles.List>
      <Styles.Project id="personal-chatbot">
        <Styles.ProjectEyebrow>
          {copy.personalProject.eyebrow}
        </Styles.ProjectEyebrow>
        <Styles.ProjectTitle>{copy.personalProject.title}</Styles.ProjectTitle>
        <p>{copy.personalProject.description}</p>
        <TagList
          label={copy.personalProject.tools}
          items={copy.personalProject.stack}
        />
      </Styles.Project>
    </Styles.Section>
  );
}
