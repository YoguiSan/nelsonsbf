import React from "react"
import RedDotAirsoftLogo from "../../img/logo.png"
import ScopeLogo from "../../img/Logo-SCOPE-No-Version.png"
import HervanarioLogo from "../../img/Logo_-_Hervanario_-_novo.png"

export default () => {
    return(
        <article id="web">
            <h1>Projetos de web</h1>
            <section>
                <a href="http://reddotairsoft.com.br" target="_blank">
                    <h2>Red Dot Airsoft</h2>
                    <figure>
                        <img src={RedDotAirsoftLogo} />
                        <figcaption>Red Dot Airsoft</figcaption>
                    </figure>
                </a>
                <p>Site de informações em geral sobre airsoft</p>
            </section>

            <section>
                <a href="http://scope.reddotairsoft.com.br" target="_blank">
                    <h2>S.C.O.P.E.</h2>
                    <figure>
                        <img src={ ScopeLogo } />
                        <figcaption>S.C.O.P.E.</figcaption>
                    </figure>
                </a>
                <p>O S.C.O.P.E. (Sistema de Controle de Operadores, Pagamentos e Eventos) é um sistema da Red Dot Airsoft para controle da presença e comanda de operadores em eventos de airsoft</p>
            </section>

            <section>
                <a href="http://ohervanario.com.br" target="_blank">
                    <h2>O Hervanario</h2>
                    <figure>
                        <img src={ HervanarioLogo } />
                        <figcaption>O Hervanário farmácias de manipulação</figcaption>
                    </figure>
                </a>
                <p>O Hervanário é uma rede de farmácias de manipulação de medicamentos originária de SP, Capital. Juntamente com minha equipe desenvolvi o front e back end da aplicação, ficando o design a cargo da nossa designer Ana Karolina e a coordenação do projeto sob os cuidados de Breno Pedroso</p>
            </section>
        </article>
    )
}