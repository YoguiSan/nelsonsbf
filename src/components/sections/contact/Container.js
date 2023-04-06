import styles from 'styled-components';

import SectionStyles from '../assets/styles/section';

import Breakpoints from '../../../assets/json/breakpoints.json';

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

@media all and (max-width: ${Breakpoints.medium}px) {
  margin-bottom: 1rem;
}
`;
