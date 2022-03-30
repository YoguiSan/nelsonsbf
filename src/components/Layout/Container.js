import styles from 'styled-components';

export default styles.div`
@media (min-width: 481px) {
  header {
    padding-bottom: 1rem;
    top: -45px;
  
    &:hover {
      top: 0;
    }
  }
}
`;
