import styles from 'styled-components';

const grayButtonDeactivated = '#d0d0d0';
const grayHeader = '#d3d3d3';
const grayHeaderLight = '#f6f3f6';
const grayBody = '#ececec';
const redButtonClose = '#fc635c';
const blueButton = '#1270ff';
const blueButtonLighter = '#6ba4fc';
const bodyIconSelector = '.svg-inline--fa.fa-exclamation-triangle.fa-w-18.fa-lg';

export default styles.article`
left: 0;
margin: auto;
max-width: 50rem;
position: absolute;
right: 0;
width: 90%;

#mac-404-header {
  background: linear-gradient(${grayHeaderLight}, ${grayHeader});
  border-radius: .4rem .4rem 0 0;
  display: flex;
  font-family: Arial, Helvetica, sans-serif;
  padding: .5rem 1rem;
  
  #mac-404-header-title {
    margin: auto;
  }

  #mac-404-header-close,
  .mac-404-header-button-deactivated {
    background: ${redButtonClose};
    border: solid 1px #999;
    border-radius: 10rem;
    height: 1rem;
    margin: auto .2rem;
    width: 1rem;
    &.mac-404-header-button-deactivated {
      background: ${grayButtonDeactivated};
    }
  }
}

#mac-404-body {
  background: ${grayBody};
  display: flex;
  float: left;
  justify-content: center;
  min-height: 10rem;
  vertical-align: top;
  width: 100%;
  > .mac-404-text-container {
    display: flex;
    margin: auto;
    margin-top: 1rem;
    width: 90%;

    ${bodyIconSelector} {
      border-radius: 50rem;
      height: 5rem;
      margin-right: 1rem;
      width: 5rem;
    }

    .mac-404-text {
      font-family: Arial, Helvetica, sans-serif;
      font-weight: bold;
      font-size: 1rem;
      height: fit-content;
    }

    #mac-404-ok-button {
      background: linear-gradient(${blueButtonLighter}, ${blueButton});
      border: none;
      border-radius: .3rem;
      bottom: 2rem;
      color: white;
      display: block;
      position: absolute;
      right: 2rem;
      text-align: center;
      width: 7rem;
      &.wide {
        width: 10rem;
      }
    }
  }
}
`;
