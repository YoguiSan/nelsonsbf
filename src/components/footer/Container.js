import styles from 'styled-components';

export default styles.footer`
background: linear-gradient(rgba(200, 200, 200, .3), transparent);
bottom: 0;
padding-top: 1rem;
position: fixed;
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

&:hover {
  transform: translateY(0);
}

.row .card .card-body .card-title {
  font-size: .8rem;
}

@media all and (max-width: 560px) {
  position: relative;
}
`;
