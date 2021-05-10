import styles from 'styled-components';

export default styles.main`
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

article {
  margin-bottom: 1rem;
}

@media all and (max-width: 560px) {
  .row .col-sm-12 {
    margin-bottom: 1rem;
  }
}
`;
