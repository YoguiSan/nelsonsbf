import styles from 'styled-components';

const orange = '#ff8a00';

export default styles.article`
background: ${orange};
border-radius: 1rem;
font-family: Arial, Helvetica, sans-serif;
margin: auto;
max-width: 80%;
text-align: center;
text-transform: uppercase;

#detour-404-header {
  background: black;
  border: solid 3px;
  border-radius: 1rem 1rem 0 0;
  color: ${orange};
  font-size: 3rem;
  font-weight: bold;
  padding: 1rem;
}

#detour-404-body {
  font-size: 2rem;
  padding: 3rem 6rem;

  a {
    color: black;
    text-decoration: none;
    .arrow-big {
      font-size: 5rem;
      margin-left: 1rem;
    }
  }
}
`;
