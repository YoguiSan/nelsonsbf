import styles from 'styled-components';
import SectionStyles from '../assets/styles/section';

export default styles.article`
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => `
  ${SectionStyles(focused, background, fontColor)}
    margin-bottom: 5rem;
  `}

.contact-card {
  cursor: pointer;
  width: 100%;
}
`;
