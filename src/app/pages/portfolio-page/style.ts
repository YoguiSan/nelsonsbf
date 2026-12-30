import { createGlobalStyle, styled } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root {
    color-scheme: light;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
  }

  eui-toast {
    position: fixed;
    right: 1rem;
    top: 1rem;
    z-index: 1000;
  }

  :focus-visible {
    outline: 3px solid #2a4fa3;
    outline-offset: 3px;
  }
`;

export const IdentityColumn = styled.div`
  min-width: 0;
`;

export const Sidebar = styled.aside`
  padding: 0 1.5rem 1.5rem;
`;

export const Content = styled.div`
  min-width: 0;
`;

export const TopControls = styled.div`
  align-items: center;
  border-bottom: 1px solid var(--portfolio-border);
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: space-between;
  margin: 0 auto;
  max-width: 76rem;
  padding: 1rem 1.5rem;

  @media (max-width: 480px) {
    align-items: flex-start;
    flex-direction: column;
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

export const Switches = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const Main = styled.main`
  margin: 0 auto;
  max-width: 76rem;
  min-width: 0;
  padding: 3rem 1.5rem 0;

  [data-variant="b"] & {
    padding-top: 1.5rem;
  }

  [data-variant="c"] & {
    max-width: 62rem;
    padding-top: 1.5rem;
  }

  @media (max-width: 480px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

export const Footer = styled.footer`
  border-top: 1px solid var(--portfolio-border);
  margin: 3rem auto 0;
  max-width: 76rem;
  padding: 1rem 1.5rem;

  @media (max-width: 480px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

export const SkipLink = styled.a`
  background: var(--portfolio-surface);
  border: 2px solid var(--portfolio-accent);
  border-radius: 0.25rem;
  left: 1rem;
  padding: 0.5rem 1rem;
  position: fixed;
  top: 0.5rem;
  transform: translateY(-160%);
  z-index: 20;

  &:focus {
    transform: translateY(0);
  }
`;

export const Page = styled.div`
  --portfolio-page: #fafafa;
  --portfolio-surface: #fff;
  --portfolio-ink: #17212b;
  --portfolio-muted: #34495e;
  --portfolio-border: #ccc;
  --portfolio-accent: #2a4fa3;
  --portfolio-focus: #2a4fa3;
  --portfolio-button-text: #fff;
  --portfolio-type-body: 1rem;

  background: var(--portfolio-page);
  color: var(--portfolio-ink);
  font-family: "Fira Sans", Montserrat, Nunito, Roboto, sans-serif;
  font-size: var(--portfolio-type-body);
  line-height: 1.65;
  min-height: 100vh;
  overflow-wrap: anywhere;

  a {
    color: var(--portfolio-accent);
    text-underline-offset: 0.2em;
  }

  a:hover {
    text-decoration-thickness: 2px;
  }

  h1,
  h2,
  h3,
  h4,
  p {
    margin-top: 0;
  }

  p,
  li,
  dd {
    max-width: 75ch;
  }

  &[data-variant="b"] {
    --portfolio-page: #10151d;
    --portfolio-surface: #18212b;
    --portfolio-ink: #f3f6f9;
    --portfolio-muted: #c1ccd7;
    --portfolio-border: #586574;
    --portfolio-accent: #49c9e3;
    --portfolio-focus: #f5bf42;
    --portfolio-button-text: #10151d;

    color-scheme: dark;
  }

  &[data-variant="c"] {
    display: grid;
    grid-template-columns: minmax(16rem, 22rem) minmax(0, 1fr);

    ${IdentityColumn} {
      align-self: stretch;
      border-right: 1px solid var(--portfolio-border);
      min-width: 0;
    }
  }

  @media (min-width: 769px) {
    &[data-variant="c"] ${IdentityColumn} {
      height: 100vh;
      overflow-y: auto;
      position: sticky;
      top: 0;
    }
  }

  @media (max-width: 768px) {
    &[data-variant="c"] {
      display: block;

      ${IdentityColumn} {
        border-bottom: 1px solid var(--portfolio-border);
        border-right: 0;
      }

      ${Sidebar} {
        padding-top: 0;
      }
    }

    &[data-variant="b"] eui-grid,
    &[data-variant="c"] eui-grid {
      --eui-grid-template-columns: 1 !important;
    }
  }
`;
