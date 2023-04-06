import styles from 'styled-components';
import SectionStyles from '../assets/styles/section';

export default styles.article`
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => (SectionStyles(focused, background, fontColor))}

.fixed-height {
  min-height: fit-content;
  height: 100%;
}

@media all and (max-width: 560px) {
  .fixed-height {
    height: fit-content;
  }
}

`;
