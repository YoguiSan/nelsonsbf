const SectionStyles = (focused, background, fontColor) => (
  focused
    ? `
      background: ${background};
      color: ${fontColor};
      margin-bottom: 15rem;
      `
    : `
      opacity: .3;
      width: 80%;
      margin: auto;
`);

export default SectionStyles;
