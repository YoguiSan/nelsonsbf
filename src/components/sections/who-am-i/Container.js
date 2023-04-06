import Styles from 'styled-components';
import SectionStyles from '../assets/styles/section';

export default Styles.article`
transition: all .4s;
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => (SectionStyles(focused, background, fontColor))}

  p.description {
    font-family: 'Arial';
    font-size: 1.2rem;
    
    transition: opacity .4s;
    
    opacity: 0;
    
    &.focused {
      display: block;
      height: fit-content;
      margin: auto;
      opacity: 1;
    }
  }
`;
