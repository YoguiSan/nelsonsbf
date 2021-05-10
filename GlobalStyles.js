import { createGlobalStyle } from 'styled-components';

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
`;
