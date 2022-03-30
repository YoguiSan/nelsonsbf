const SectionStyles = (focused, background, fontColor) => (
  focused
    ? `
      background: ${background};
      color: ${fontColor};
      `
    : `
      opacity: .3;
      width: 80%;
      margin: auto;
      padding: 20rem auto;
`);

export default SectionStyles;
