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

export const List = styled.ul`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Group = styled.li`
  border-top: 1px solid var(--portfolio-border);
  min-width: 0;
  padding: 1rem 0;

  p {
    margin-bottom: 0.5rem;
  }
`;

export const Title = styled.h3`
  font-size: 1.3rem;
  line-height: 1.25;
  margin: 0.35rem 0 1rem;
`;

export const RelatedWork = styled.p`
  color: var(--portfolio-muted);
  font-size: 0.9rem;
`;

export const Project = styled.article`
  border-left: 3px solid var(--portfolio-accent);
  margin-top: 1.5rem;
  padding: 0.5rem 1rem;
`;

export const ProjectEyebrow = styled.p`
  color: var(--portfolio-muted);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
`;

export const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  line-height: 1.25;
  margin: 0 0 0.5rem;
`;
