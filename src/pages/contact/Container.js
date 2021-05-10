import styles from 'styled-components';

export default styles.main`
.card {
  cursor: pointer;

  .card-img {
    transition: all .3s;
    margin-bottom: 1rem;
  }

  .card-title {
    text-align: center;
  }

  &:hover {
    .card-img {
      opacity: .7;
      width: 110%;
    }
  }
}

form label {
  &,
  & > * {
    width: 100%;
  }

  > * {
    display: block;
  }

  .error {
    border: solid 1px red;
  }

  .error-message {
    color: red;
    font-size: 0.7rem;
    font-weight: bold;
  }
}

`;
