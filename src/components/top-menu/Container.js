import styles from 'styled-components';

const gray = '#9d9d9d';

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
  a.nav-link, a.nav-link * {
    opacity: 1;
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

a.nav-link, a.nav-link * {
  color: black;
  opacity: .4;
}

.navbar-light .navbar-nav .nav-link {
  color: white;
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
