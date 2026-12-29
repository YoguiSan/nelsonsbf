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

  [data-variant="b"] & {
    margin-top: 2rem;
    padding-top: 1rem;
  }
`;

export const Timeline = styled.ol`
  border-left: 2px solid var(--portfolio-border);
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.5rem;
`;

export const Entry = styled.li`
  margin-bottom: 2rem;
  position: relative;

  &::before {
    background: var(--portfolio-accent);
    border: 2px solid var(--portfolio-page);
    border-radius: 50%;
    content: "";
    height: 0.75rem;
    left: calc(-1.5rem - 0.4rem);
    position: absolute;
    top: 0.35rem;
    width: 0.75rem;
  }

  ul {
    line-height: 1.6;
    padding-left: 1.25rem;
  }
`;

export const Company = styled.h3`
  font-size: 1.3rem;
  line-height: 1.25;
  margin: 0 0 0.5rem;
`;

export const Meta = styled.p`
  color: var(--portfolio-muted);
  font-weight: 600;
  margin: -0.5rem 0 0.75rem;
`;

export const BlockHeading = styled.h4`
  font-size: 1rem;
  margin: 1rem 0 0.35rem;
`;

export const Earlier = styled.p`
  border-top: 1px solid var(--portfolio-border);
  padding-top: 1rem;
`;
