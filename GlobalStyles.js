import { createGlobalStyle } from 'styled-components';

const loadingspinnerSelector = '.modal-content > .modal-body > .spinner-border';

export default createGlobalStyle`
form label {
  display: flex;
  flex-direction: column;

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

#modal-loading.modal-dialog {
  width: fit-content;

  ${loadingspinnerSelector} {
    display: block;
    margin: auto;
  }
}
`;
