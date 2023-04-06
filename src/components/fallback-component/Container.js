import styles from 'styled-components';

const Container = styles.article`
background: black;
border-radius: 1rem;
bottom: 0;
display: flex;
flex-wrap: wrap;
height: fit-content;
justify-content: center;
left: 0;
margin: auto;
max-height: 20rem;
padding: 2rem;
position: absolute;
right: 0;
top: 0;
width: fit-content;

* {
  color: white;
  font-family: sans-serif;
  width: 100%;
}

h1 {
  text-transform: uppercase;
}

h1, p {
  display: block;
  text-align: center;

  &#error-info {
    color: yellow;
  }
}

button {
  background: none;
  border: solid 3px white;
  border-radius: 1rem;
  color: white;
  font-weight: bold;
  letter-spacing: .2rem;
  padding: 1rem;
  text-transform: uppercase;
  width: fit-content;
}
`;

export default Container;
