import React from 'react';
import RedDotAirsoftLogo from '../../img/logo.png';
import ScopeLogo from '../../img/Logo-SCOPE-No-Version.png';
import HervanarioLogo from '../../img/Logo_-_Hervanario_-_novo.png';

export default () => (
  <article id="web">
    <h1>Projetos de web</h1>
    <section>
      <a href="http://reddotairsoft.com.br" rel="noopener noreferrer" target="_blank">
        <figure>
          <img alt="Red Dot Airsoft" src={RedDotAirsoftLogo} />
          <figcaption>Red Dot Airsoft</figcaption>
        </figure>
      </a>
      <p>Site de informações em geral sobre airsoft</p>
    </section>

    <section>
      <a href="http://scope.reddotairsoft.com.br" rel="noopener noreferrer" target="_blank">
        <figure>
          <img alt="S.C.O.P.E." src={ScopeLogo} />
          <figcaption>S.C.O.P.E.</figcaption>
        </figure>
      </a>
      <p>O S.C.O.P.E. (Sistema de Controle de Operadores, Pagamentos e Eventos) é um sistema da Red Dot Airsoft para controle da presença e comanda de operadores em eventos de airsoft</p>
    </section>

    <section>
      <a href="http://ohervanario.com.br" rel="noopener noreferrer" target="_blank">
        <figure>
          <img alt="O Hervanário" src={HervanarioLogo} />
          <figcaption>O Hervanário</figcaption>
        </figure>
      </a>
      <p>O Hervanário é uma rede de farmácias de manipulação de medicamentos originária de SP, Capital. Juntamente com minha equipe desenvolvi o front e back end da aplicação, ficando o design a cargo da nossa designer Ana Karolina e a coordenação do projeto sob os cuidados de Breno Pedroso</p>
    </section>
  </article>
);
