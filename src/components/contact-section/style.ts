import styled from "styled-components";

export const Section = styled.section`
  border-top: 1px solid var(--portfolio-border);
  margin: 5rem auto 0;
  max-width: 64rem;
  padding-top: 1.5rem;
  scroll-margin-top: 1.5rem;

  [data-variant="b"] & {
    margin-top: 2rem;
    padding-top: 1rem;
  }

  eui-button {
    display: inline-block;
    width: auto;

    button {
      border: 1px solid var(--portfolio-accent);
      border-radius: 0.3rem;
      cursor: pointer;
      font: inherit;
      min-height: 2.75rem;
      padding: 0.65rem 1rem;
      width: auto;
    }
  }
`;

export const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
`;
