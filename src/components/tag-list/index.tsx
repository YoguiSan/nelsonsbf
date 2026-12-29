import * as Styles from "./style";

type Props = Readonly<{
  items: readonly string[];
  label: string;
}>;

export function TagList({ items, label }: Props) {
  return (
    <Styles.Container>
      <Styles.Label>{label}</Styles.Label>
      <Styles.List>
        {items.map((item) => (
          <Styles.Tag key={item}>{item}</Styles.Tag>
        ))}
      </Styles.List>
    </Styles.Container>
  );
}
