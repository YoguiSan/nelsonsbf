import styles from 'styled-components';

import Breakpoints from '../../assets/json/breakpoints.json';

export default styles.footer`
background: linear-gradient(rgba(200, 200, 200, .3), transparent);
bottom: 0;
padding-top: 1rem;
transform: translateY(95%);
transition: all .3s;
width: 100%;

&::before {
  background: rgba(200, 200, 200, .4);
  content: "";
  filter: blur(.2rem);
  height: 4px;
  position: absolute;
  top: -5px;
  width: 100%;
}

.row .card {
  display: none;
}

&:hover {
  & .row .card {
    display: block;
  }
}

.row .card .card-body .card-title {
  font-size: .8rem;
}

@media all and (max-width: ${Breakpoints.large}px) {
  position: relative;
}
`;
