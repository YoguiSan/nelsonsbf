import styles from 'styled-components';

import ReactBackground from '../../assets/img/React.js_logo-512.png';

export default styles.main`
transition: background .4s;
  ${({
    background = 'white',
    fontColor = 'black',
  }) => `
  background: ${background};
  color: ${fontColor};
  `}

#cover-images-container {
  figure {
    height: fit-content;
    margin: 0;
  }
}

#profile-pic {
  background: url(${ReactBackground}) no-repeat;
  background-size: 100%;
  border-radius: 5rem;
  position: relative;
}

#profile-pic img.top-pic {
  transition: all 1s;

  &:hover {
    width: 110%;
  }
}
`;
