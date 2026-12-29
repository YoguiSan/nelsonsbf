import styled from "styled-components";

export const Container = styled.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

export const Label = styled.span`
  font-size: 0.9rem;
  font-weight: 700;
`;

export const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const Tag = styled.li`
  border: 1px solid var(--portfolio-border);
  border-radius: 999px;
  font-size: 0.85rem;
  line-height: 1.35;
  padding: 0.2rem 0.55rem;
`;
