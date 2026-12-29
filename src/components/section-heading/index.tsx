import * as Styles from "./style";

type Props = Readonly<{
  eyebrow: string;
  heading: string;
  id: string;
}>;

export function SectionHeading({ eyebrow, heading, id }: Props) {
  return (
    <Styles.Container>
      <Styles.Eyebrow>{eyebrow}</Styles.Eyebrow>
      <Styles.Heading id={id}>{heading}</Styles.Heading>
    </Styles.Container>
  );
}
