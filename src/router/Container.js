import styles from 'styled-components';

const loadingspinnerSelector = '.modal-content > .modal-body > .spinner-border';
const toastIconSelector = '.svg-inline--fa';
const toastButtonCloseSelector = '.close';

export default styles.div`
#modal-loading {
  width: fit-content;

  ${loadingspinnerSelector} {
    display: block;
    margin: auto;
  }
}

#toast-messages {
  background: white;
  position: absolute;
  right: 0;
  top: 4rem;
  z-index: 10000;

  .toast-header {
    background: #111;
    color: white;
    font-size: 1.2rem;
    padding-right: 2.5rem;

    ${toastButtonCloseSelector} {
      position: absolute;
      right: .3rem;
    }
  }

  ${toastIconSelector} {
    margin-right: 1rem;
  }

  ${toastButtonCloseSelector} {
    color: red;
  }
}

@media all and(max-width: 560px) {
  #modal-loading {
    margin: auto;
  }
}
`;
