import styled from "styled-components";

export const Label = styled.label`
  bottom: 1rem;
  display: flex;
  flex-direction: column;
  font-weight: 600;
  gap: 0.2rem;
  opacity: 0;
  position: fixed;
  right: 1rem;
  transition: all 0.3s ease-in-out;

  &:hover {
    opacity: 1;
  }
`;

export const Select = styled.select`
  background: var(--portfolio-surface);
  border: 1px solid var(--portfolio-border);
  border-radius: 0.25rem;
  color: var(--portfolio-ink);
  font: inherit;
  max-width: 100%;
  min-height: 2.5rem;
  padding: 0.35rem 0.6rem;
`;
