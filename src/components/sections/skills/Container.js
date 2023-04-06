import styles from 'styled-components';

import SectionStyles from '../assets/styles/section';

import Breakpoints from '../../../assets/json/breakpoints.json';

export default styles.article`
transition: all .4s;
  ${({
    focused,
    background = 'white',
    fontColor = 'black',
  }) => (SectionStyles(focused, background, fontColor))}

@keyframes progress {
  from {
    filter: grayscale(100%);
    width: 0;
  }

  to {
    filter: grayscale(0);
    width: 100%;
  }
}

.progress {
  animation-duration: 3s;
  animation-name: progress;
}

.icon {
  margin-right: 1rem;
  width: 3rem;
}

@media all and (max-width: ${Breakpoints.large}px) {
  .row .col-sm-12 {
    margin-bottom: 1rem;
  }
}
`;
