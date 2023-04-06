import styles from 'styled-components';

import Breakpoints from '../../assets/json/breakpoints.json';

const gray = '#333';

export default styles.div`
.dropdown-menu.show[aria-labelledBy=menu-dropdown-options] {
  left: unset;
  right: 0;
}

header {
  #menu-dropdown-options {
    color: white;

    &::after {
      color: black;
    }
  }

  .dropdown-menu .theme-selector {
    background: none;
    border: none;
    padding: .5rem;
    transition: all .2s;
    width: 100%;

    &:hover {
      border-bottom: solid 1px #3333;
      border-top: solid 1px #3333;
      font-size: 1.1rem;
    }

    &.active {
      border: solid 1px ${gray};
      font-size: 1.2rem;
    }
  }
}

@media all and (max-width: ${Breakpoints.large}px) {
  .dropdown-menu.show[aria-labelledBy=menu-dropdown-options] {
    right: unset;
  }
}
`;
