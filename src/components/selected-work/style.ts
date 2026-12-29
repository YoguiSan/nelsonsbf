import styled from "styled-components";

export const Section = styled.section`
  border-top: 1px solid var(--portfolio-border);
  margin: 5rem auto 0;
  max-width: 64rem;
  padding-top: 1.5rem;
  scroll-margin-top: 1.5rem;

  eui-grid {
    padding: 0;
  }

  [data-variant="b"] & {
    margin-top: 2rem;
    padding-top: 1rem;
  }

  [data-variant="c"] & {
    border-top: 0;
    margin-top: 0;
  }

  @media (max-width: 768px) {
    [data-variant="b"] & eui-grid,
    [data-variant="c"] & eui-grid {
      --eui-grid-template-columns: 1 !important;
    }
  }
`;

export const Case = styled.article`
  min-width: 0;

  eui-card {
    background: var(--portfolio-surface);
    border: 1px solid var(--portfolio-border);
    border-radius: 0.5rem;
    box-shadow: none;
    display: block;
    height: 100%;
    padding: 1rem;
  }

  .eui-card-body {
    grid-column: 1 / -1;
    min-width: 0;
    padding-left: 0;
  }

  h3 {
    font-size: 1.3rem;
    line-height: 1.25;
    margin: 0 0 1rem;
  }

  [data-variant="b"] & eui-card {
    border-left: 3px solid var(--portfolio-accent);
  }
`;

export const CaseContent = styled.div``;

export const Client = styled.p`
  color: var(--portfolio-muted);
  font-size: 0.9rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
`;

export const CaseTitle = styled.h3``;

export const Details = styled.dl`
  display: grid;
  gap: 1rem;
  margin: 0;

  dt {
    font-weight: 700;
  }

  dd {
    line-height: 1.6;
    margin: 0.25rem 0 0;
  }
`;
