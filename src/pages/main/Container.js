import styles from 'styled-components';

import ReactBackground from '../../assets/img/React.js_logo-512.png';

export default styles.main`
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
