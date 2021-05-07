import styles from 'styled-components';

export default styles.div`
@keyframes sweep {
  from {
    transform: translateX(-200%);
  }
  
  to {
    transform: translateX(+2000%);
  }
}

main {
  margin-bottom: 4rem;
  margin-top: 4rem;

  figure {
    overflow: hidden;
    position: relative;

    img {
      margin: auto;
      transition: all 1s;
      vertical-align: middle;
      width: 100%;

      &:hover {
        opacity: .6;
        width: 110%;
      }
    }

    figcaption {
      background: black;
      bottom: 0;
      color: white;
      opacity: .8;
      padding: .4rem;
      position: absolute;
      width: 100%;
    }
  }
}

#store-loader {
  bottom: 0;
  height: fit-content;
  left: 0;
  margin: auto;
  overflow: hidden;
  position: absolute;
  right: 0;
  top: 0;
  width: fit-content;

  #store-loader-sweeper {
    animation-duration: 2s;
    animation-iteration-count: infinite;
    animation-name: sweep;
    background: linear-gradient(90deg, transparent, white, transparent);
    display: block;
    height: 100%;
    left: 0;
    position: absolute;
    width: 2rem;
  }
}
`;
