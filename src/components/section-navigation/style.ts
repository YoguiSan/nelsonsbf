import styled from "styled-components";

export const Navigation = styled.nav``;

export const LinkList = styled.ul`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;

  [data-variant="c"] & {
    align-items: flex-start;
    flex-direction: column;
  }

  @media (max-width: 768px) {
    [data-variant="c"] & {
      flex-direction: row;
    }
  }
`;

export const Link = styled.a`
  border-radius: 0.2rem;
  display: inline-block;
  padding: 0.3rem 0.45rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-decoration-thickness: 2px;
  }

  [data-variant="c"] & {
    padding-left: 0;
  }
`;
