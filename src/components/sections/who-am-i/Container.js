import Styles from 'styled-components';
import SectionStyles from '../assets/styles/section';

export default Styles.article`
transition: all .4s;
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => (SectionStyles(focused, background, fontColor))}

  .description-myself {
    font-family: 'Arial';

    transition: opacity .4s;

    opacity: 0;

    &.focused {
      opacity: 1;
    }
  }
`;
