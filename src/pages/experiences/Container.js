import styles from 'styled-components';

export default styles.main`
.container > .row:first-child {
  margin-bottom: 1rem;
  > .d-flex button {
    margin: .2rem;
  }
}

.carousel-item .carousel-caption {
  background: linear-gradient(transparent, #007bff);

  h3 {
    text-shadow: 1px 1px black;
  }
    
  p {
    font-weight: 600;
  }
}

.card {
  box-sizing: border-box;
  padding: 1rem;
}

.accordion .card {
  background-color: transparent;

  button {
    color: white;
    text-decoration: none;
  }
}

@media all and (max-width: 560px) {
  .card {
    margin-bottom: 1rem;
  }
  .carousel-fade .carousel-item {
    min-height: 20rem;
  }
}

`;
