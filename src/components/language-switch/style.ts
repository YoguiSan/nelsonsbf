import styled from "styled-components";

export const Navigation = styled.nav`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  [data-variant="c"] & {
    margin-top: 1rem;
  }
`;

export const Current = styled.span`
  color: var(--portfolio-ink);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
`;

export const Link = styled.a`
  border: 1px solid var(--portfolio-border);
  border-radius: 0.25rem;
  display: inline-block;
  min-height: 2.5rem;
  padding: 0.35rem 0.6rem;
  text-decoration: none;
`;
