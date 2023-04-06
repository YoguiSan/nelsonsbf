import styles from 'styled-components';

import Breakpoints from '../../../../assets/json/breakpoints.json';

const bodyBackground = '#e9e7d8';
const closeRed = '#eb0100';
const closeRedLighter = '#f7aaa9';
const windowsBlue = '#1265d3';
const windowsBlueLighter = '#5c82be';
const shadow = '#9c9694';

const bodyIconSelector = '.svg-inline--fa.fa-times-circle.fa-w-16.fa-lg';

export default styles.article`
left: 0;
margin: auto;
max-width: 50rem;
position: absolute;
right: 0;
width: 90%;

#windows-404-header {
  background: linear-gradient(${windowsBlue}, ${windowsBlueLighter});
  border-radius: 7px 7px 0 0;
  float: left;
  padding: .3rem;
  padding-left: 1rem;
  width: 100%;

  > p#windows-404-header-title {
    color: white;
    display: block;
    float: left;
    font-family: Tahoma;
    margin: auto;
    text-shadow: 2px 2px black;
  }

  > button#windows-404-header-close {
    background: ${closeRed};
    border: solid 2px white;
    border-radius: 5px;
    color: white;
    float: right;
    font-family: 'Segoe MDL2 Assets', sans-serif;
    font-size: 1rem;
    font-weight: bold;
    height: 2rem;
    width: 2rem;
  }
}

#windows-404-body {
  background: ${bodyBackground};
  display: flex;
  float: left;
  justify-content: center;
  min-height: 10rem;
  vertical-align: middle;
  width: 100%;
  &.tall {
    min-height: fit-content;
    padding-bottom: 1rem;
    padding-top: 1rem;
    > .windows-404-text-container > .windows-404-text {
      font-size: 1.3rem;
    }
  }

  > .windows-404-text-container {
    display: flex;
    flex-wrap: wrap;
    margin: auto;
    max-width: 90%;

    ${bodyIconSelector} {
      border-radius: 50rem;
      box-shadow: 5px 5px 0 0 ${shadow};
      height: 3rem;
      margin-right: 1rem;
      width: 3rem;
    }
  
    .windows-404-text {
      font-family: Tahoma;
      font-size: 2rem;
      height: fit-content;
      margin: auto;
    }
  
    #windows-404-ok-button {
      background: ${bodyBackground};
      border: solid 1px black;
      border-radius: .2rem;
      color: black;
      margin: auto;
      margin-top: 2rem;
      max-width: 7rem;
      padding: .2rem .5rem;
      text-align: center;
      width: 100%;
      &.wide {
        min-width: fit-content;
      }
    }
  }
}

@media all and (max-width: ${Breakpoints.large}px) {
  #windows-404-body > .windows-404-text-container .windows-404-text {
    font-size: 1rem;
    max-width: 15rem;
  }
}

`;
