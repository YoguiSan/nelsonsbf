import styles from 'styled-components';

const gray = '#9d9d9d';
/*
const woodDark = '#56342a';
const woodLight = '#d7ba89';
const bricksRed = '#cb4154';
*/

export default styles.header`
background: linear-gradient(transparent, rgba(200, 200, 200, .3));
margin-bottom: 1rem;
position: fixed;
top: 0;
transition: all .2s;
width: 100%;
z-index: 100;

&:hover {
  background: linear-gradient(transparent, rgba(127, 236, 255, 0.3));
  .navbar-light .navbar-nav .nav-link {
    color: ${gray};
    text-shadow: 1px 0 0 white, -1px 0 0 white, 0 1px 0 white, 0 -1px 0 white, 1px 1px white, -1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white;
    transition: all .2s;
  }
}

&::after {
  background: rgba(200, 200, 200, .4);
  bottom: -5px;
  content: "";
  filter: blur(.2rem);
  height: 4px;
  position: absolute;
  width: 100%;
}

.ui.menu a {
  padding: 1rem;
  text-decoration: none;
}

.navbar-light .navbar-nav .nav-link {
  color: white;
  // text-shadow: 2px 0 0 black, -2px 0 0 black, 0 2px 0 black, 0 -2px 0 black, 1px 1px black, -1px -1px 0 black, 1px -1px 0 black, -1px 1px 0 black;
  text-shadow: 1px 0 0 ${gray}, -1px 0 0 ${gray}, 0 1px 0 ${gray}, 0 -1px 0 ${gray}, 1px 1px ${gray}, -1px -1px 0 ${gray}, 1px -1px 0 ${gray}, -1px 1px 0 ${gray};
  transition: all .2s;
  &:hover {
    color: black;
    text-shadow: 2px 0 0 white, -2px 0 0 white, 0 2px 0 white, 0 -2px 0 white, 1px 1px white, -1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white;
  }
}

@media all and (max-width: 560px) {
  :hover {
    background: linear-gradient(white, rgba(127, 236, 255, 1));
  }

  .navbar-toggler {
    background: white;
    transition: all .3s;

    &.collapsed {
      background: transparent;
      transform: scaleY(-1);
    }
  }
}

`;
