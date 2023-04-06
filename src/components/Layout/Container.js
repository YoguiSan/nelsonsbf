import styles from 'styled-components';

import Breakpoints from '../../assets/json/breakpoints.json';

import Colors from '../../utils/colors';

export default styles.div`
header ul li {
  text-shadow: 2px 2px white;

  background: ${Colors.glassMenu};
  
  ul li {
    background: white;
  }
}

@media (min-width: ${Breakpoints.medium}px) {
  header {
    padding-bottom: 1rem;
    top: -45px;
    
    &:hover {
      top: 0;
    }

    ul li {
      background: none;
    }
  }
}
`;
