import styles from 'styled-components';

import Colors from '../../utils/colors';

export default styles.div`
header ul li {
  text-shadow: 2px 2px white;

  background: ${Colors.glassMenu};
  
  ul li {
    background: white;
  }
}

@media (min-width: 481px) {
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
