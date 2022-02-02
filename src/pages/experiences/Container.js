import styles from 'styled-components';

export default styles.main`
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
