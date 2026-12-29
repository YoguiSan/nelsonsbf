import styled from "styled-components";

export const Header = styled.header`
  display: block;
  margin: 0 auto;
  max-width: 76rem;
  min-width: 0;
  padding: 5rem 1.5rem 1.5rem;

  [data-variant="b"] & {
    align-items: center;
    display: grid;
    gap: 1.5rem;
    grid-template-columns: minmax(0, 1fr) 12rem;
    padding-bottom: 2rem;
    padding-top: 2rem;
  }

  [data-variant="c"] & {
    padding: 1.5rem;
  }

  [data-variant="c"] & h1 {
    font-size: clamp(2rem, 2.7vw, 2.6rem);
    letter-spacing: -0.035em;
  }

  @media (max-width: 768px) {
    [data-variant="a"] & {
      padding: 3rem 1rem 1rem;
    }

    [data-variant="b"] & {
      grid-template-columns: minmax(0, 1fr);
      padding: 1.5rem 1rem;
    }

    [data-variant="c"] & {
      padding: 1.5rem 1rem 1rem;
    }
  }
`;

export const Text = styled.div`
  max-width: 60rem;

  [data-variant="b"] & {
    max-width: none;
  }
`;

export const Eyebrow = styled.p`
  color: var(--portfolio-muted);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
`;

export const Name = styled.h1`
  font-size: clamp(2.5rem, 5.5vw, 4.5rem);
  letter-spacing: -0.045em;
  line-height: 1.03;
  margin: 0 0 1rem;

  [data-variant="b"] & {
    font-size: clamp(2.5rem, 7vw, 5rem);
  }
`;

export const Role = styled.p`
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 0.5rem;

  [data-variant="b"] & {
    color: var(--portfolio-accent);
  }
`;

export const Focus = styled.span`
  font-weight: 400;

  [data-variant="b"] & {
    color: var(--portfolio-ink);
  }
`;

export const Positioning = styled.p`
  font-size: 1.25rem;
  line-height: 1.65;
  margin: 1rem 0;
  max-width: 56ch;
`;

export const Details = styled.p`
  line-height: 1.65;
  margin: 0.5rem 0;
  max-width: 75ch;
`;

export const Availability = styled.p`
  color: var(--portfolio-muted);
  font-size: 0.95rem;
  line-height: 1.65;
  margin: 0.5rem 0;
  max-width: 75ch;
`;

export const Actions = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;

  [data-variant="c"] & {
    gap: 0.35rem;
  }

  @media (max-width: 480px) {
    align-items: stretch;
    flex-direction: column;
    max-width: 14rem;
  }
`;

export const Action = styled.a`
  border: 1px solid var(--portfolio-border);
  border-radius: 0.25rem;
  color: var(--portfolio-ink);
  display: inline-block;
  padding: 0.45rem 0.65rem;
  text-align: center;
  text-decoration: none;

  &:hover {
    background: var(--portfolio-surface);
    text-decoration: underline;
  }

  &:first-child {
    background: var(--portfolio-ink);
    border-color: var(--portfolio-ink);
    color: var(--portfolio-page);
  }
`;

export const Photo = styled.div`
  max-width: 11rem;

  [data-variant="b"] & {
    grid-column: 2;
    grid-row: 1;
  }

  [data-variant="c"] & {
    max-width: 11rem;
  }

  eui-figure {
    display: block;
  }

  img {
    aspect-ratio: 1;
    border: 1px solid var(--portfolio-border);
    border-radius: 0.5rem;
    display: block;
    object-fit: cover;
    width: 100%;
  }

  @media (max-width: 768px) {
    [data-variant="b"] & {
      grid-column: 1;
      grid-row: auto;
    }
  }

  @media (max-width: 480px) {
    max-width: 6rem;
  }
`;

export const PhotoCaption = styled.p`
  color: var(--portfolio-muted);
  font-size: 0.9rem;
  margin: 0.5rem 0 0;
`;
