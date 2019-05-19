import React from "react"

export default () => {
    return(
        <article id="skills">
            <h1>Competências e conhecimentos</h1>
            <section className="scolarship">
                <h2>Escolaridade</h2>
                <ul>
                    <li><span className="year">2010</span> - Ensino médio pelo Colégio Adventista do Campo Limpo (CACLI)</li>
                    <li><span className="year">2015</span> - Bacharelado em Ciência da Computação pelas Faculdades Metropolitanas Unidas (FMU - campus Liberdade)</li>
                </ul>
            </section>

            <section>
                <h2>Idiomas</h2>
                <ul>
                    <li>Inglês - <span className="proficiency-level high">Fluente para leitura, escrita e conversação (nível proficiency certificado)</span> - FISK</li>
                    <li>Espanhol - <span className="proficiency-level medium">Intermediário para leitura, escrita e conversação</span> - FISK</li>
                </ul>
            </section>

            <section>
                <h2>Desenvolvimento Web</h2>
                <ul>
                    <h3>Desenvolvimento full stack utilizando:</h3>
                    <li>HTML5</li>
                    <li>Javascript</li>
                    <li>React + Redux</li>
                    <li>PHP</li>
                    <li>Banco de dados MySQL</li>
                    <li>Bootstrap</li>
                </ul>
            </section>

            <section>
                <h2>Outros</h2>
                <ul>
                    <h3>Software e desenvolvimento</h3>
                    <li>Conhecimentos básicos em modelagem 3D (utilizando Blender)</li>
                    <li>Conhecimentos básicos em edição de vídeo (também utilizando Blender)</li>
                    <li>Conhecimentos básicos em edição de imagens (utilizando GIMP e Photoshop)</li>
                    <li>Noções de vetorização e criação de logomarcas (utilizando Inkscape e Corel DRAW)</li>

                    <h3>Sistemas operacionais e escritório</h3>
                    <li>Linux (em especial Ubuntu e distribuições de manutenção e recovery, como Clonezilla e Systemrescuecd),  Mac OS e Windows, ambientes gráficos e terminais</li>
                    <li>Conhecimentos intermediários em aplicações de escritório (pacote Office e LibreOffice)</li>

                    <h3>Música</h3>
                    <li>Vocais (limpo, drive, fry e gutural)</li>
                    <li>Contrabaixo</li>
                    <li>Guitarra base</li>
                    <li>Noções de mixagem e gravação (utilizando REAPER e Audacity)</li>
                    <li>Composição utilizando DAW's (Caustic 3, Hydrogen)</li>
                </ul>
            </section>
        </article>
    )
}