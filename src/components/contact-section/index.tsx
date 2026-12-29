import profile from "@/content/portfolio-profile.json";
import type { PortfolioCopy } from "@/content/portfolio-copy";
import { SectionHeading } from "@/components/section-heading";
import * as Styles from "./style";

type Props = Readonly<{ copy: PortfolioCopy }>;

export function ContactSection({ copy }: Props) {
  return (
    <Styles.Section aria-labelledby="contact-heading" id="contact">
      <SectionHeading
        eyebrow={copy.contact.eyebrow}
        heading={copy.contact.heading}
        id="contact-heading"
      />
      <eui-button
        color="var(--portfolio-accent)"
        font-color="var(--portfolio-button-text)"
        label={copy.hero.contact}
        onClick={() => {
          window.location.href = `mailto:${profile.email}`;
        }}
        type="button"
        variant="primary"
      >
        {copy.hero.contact}
      </eui-button>
      <Styles.List>
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <a href={profile.phoneHref}>{profile.phone}</a>
        </li>
        <li>
          <a href={profile.linkedIn}>LinkedIn</a>
        </li>
        <li>
          <a href={profile.github}>GitHub</a>
        </li>
        <li>
          <a href={profile.website}>{profile.websiteLabel}</a>
        </li>
        <li>
          <a download href={profile.cv.en}>
            {copy.hero.downloadEn}
          </a>
        </li>
        <li>
          <a download href={profile.cv["pt-BR"]}>
            {copy.hero.downloadPt}
          </a>
        </li>
      </Styles.List>
    </Styles.Section>
  );
}
