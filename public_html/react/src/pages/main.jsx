import React from 'react';
import MainImage from '../img/me.jpg';
import ReactLogo from '../img/apowermirror.png';

export default () => (
  <article id="main">
    <figure>
      <img alt="" src={MainImage} className="foreground" />
      <img alt="" src={ReactLogo} className="background" />
      <figcaption>Este site é feito em React</figcaption>
    </figure>
    <section id="social-feeds">
      <h2>Redes sociais</h2>
      <div id="pixlee_container" />
    </section>
  </article>
);
