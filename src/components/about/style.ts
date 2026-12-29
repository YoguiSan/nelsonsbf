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
`;

export const Description = styled.p`
  color: var(--portfolio-muted);
  font-size: 1.08rem;
  line-height: 1.65;
  max-width: 54rem;
`;

export const Education = styled.p`
  border-top: 1px solid var(--portfolio-border);
  font-weight: 600;
  padding-top: 1rem;
`;
