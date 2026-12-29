import * as Styles from "./style";

type Props = Readonly<{
  label: string;
  links: readonly { href: string; label: string }[];
}>;

export function SectionNavigation({ label, links }: Props) {
  return (
    <Styles.Navigation aria-label={label}>
      <Styles.LinkList>
        {links.map((link) => (
          <li key={link.href}>
            <Styles.Link href={link.href}>{link.label}</Styles.Link>
          </li>
        ))}
      </Styles.LinkList>
    </Styles.Navigation>
  );
}
