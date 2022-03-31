import styles from 'styled-components';
import SectionStyles from '../assets/styles/section';

export default styles.article`
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => `
  ${SectionStyles(focused, background, fontColor)}
    ${focused && 'padding-bottom: 10rem;'}
  `}

.contact-card {
  cursor: pointer;
  width: 100%;
}
`;
