import React from 'react';

import Container from './Container';

const Detour = () => (
  <Container id="detour-404">
    <section id="detour-404-header">
      Atenção
    </section>
    <section id="detour-404-body">
      <a href="/">
        Obras na página. Desvio obrigatório
        <span className="arrow-big">→</span>
      </a>
    </section>
  </Container>
);

export default Detour;
