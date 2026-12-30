import profile from "@/content/portfolio-profile.json";
import * as Styles from "./style";

export function ContactLinks() {
  return (
    <Styles.Address>
      <Styles.Link href={`mailto:${profile.email}`}>
        {profile.email}
      </Styles.Link>
      <Styles.Link href={profile.phoneHref}>{profile.phone}</Styles.Link>
      <Styles.Link href={profile.linkedIn}>LinkedIn</Styles.Link>
      <Styles.Link href={profile.github}>GitHub</Styles.Link>
      <Styles.Link href={profile.website}>{profile.websiteLabel}</Styles.Link>
    </Styles.Address>
  );
}
