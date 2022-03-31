import Styles from 'styled-components';
import SectionStyles from '../assets/styles/section';

export default Styles.article`
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => (SectionStyles(focused, background, fontColor))}

  padding-top: 15rem;
  padding-bottom: 15rem;

  figure {
    height: fit-content;
    margin: 0;
  }

  @media (max-width: 480px) {
    padding-top: 1rem;
  }
`;
