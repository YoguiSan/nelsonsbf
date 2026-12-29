import type { PortfolioCopy } from "@/content/portfolio-copy";
import profile from "@/content/portfolio-profile.json";
import * as Styles from "./style";

type Props = Readonly<{ copy: PortfolioCopy }>;

export function Identity({ copy }: Props) {
  return (
    <Styles.Header>
      <Styles.Text>
        <Styles.Eyebrow>{copy.hero.eyebrow}</Styles.Eyebrow>
        <Styles.Name>{profile.name}</Styles.Name>
        <Styles.Role>
          {copy.hero.role} <Styles.Focus>{copy.hero.focus}</Styles.Focus>
        </Styles.Role>
        <Styles.Positioning>{copy.hero.positioning}</Styles.Positioning>
        <Styles.Details>{copy.hero.details}</Styles.Details>
        <Styles.Availability>{copy.hero.availability}</Styles.Availability>
        <Styles.Actions aria-label={copy.hero.professionalLinks}>
          <Styles.Action download href={profile.cv.en}>
            {copy.hero.downloadEn}
          </Styles.Action>
          <Styles.Action download href={profile.cv["pt-BR"]}>
            {copy.hero.downloadPt}
          </Styles.Action>
          <Styles.Action href={profile.linkedIn}>LinkedIn</Styles.Action>
          <Styles.Action href={profile.github}>GitHub</Styles.Action>
          <Styles.Action href={`mailto:${profile.email}`}>
            {copy.hero.contact}
          </Styles.Action>
        </Styles.Actions>
      </Styles.Text>
      <Styles.Photo>
        <eui-figure src="/portfolio-photo-placeholder.svg" alt="" />
        <Styles.PhotoCaption>{copy.hero.photoPlaceholder}</Styles.PhotoCaption>
      </Styles.Photo>
    </Styles.Header>
  );
}
