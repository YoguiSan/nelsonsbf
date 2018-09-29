import React, { Component } from 'react';
import MainImage from '../img/me.jpeg';
import TVCulturaLogo from '../img/tvcultura.jpg'
import WizardLogo from "../img/wizard-logo-escola.png"
import GloboLogo from "../img/globo-tv-logo.png"
import StefaniniLogo from "../img/stefanini.png"

export class Main extends React.Component{
    render(){
        return(
            <article id="main">
                <figure>
                    <img src={ MainImage } />
                    <figcaption>Este site é feito em React</figcaption>
                </figure>
            </article>
        )
    }
}

export class Experiences extends React.Component{
    render(){
        return(
            <article id="experiences">
                <h1>Experiência profissional</h1>
                <section>
                    <figure>
                        <img src={ TVCulturaLogo } />
                        <figcaption>TV Cultura/Fundação Padre Anchieta</figcaption>
                    </figure>
                    <p className="date">
                        Período: agosto/2018 em diante
                    </p>
                    <p></p>
                    <p>
                        Desenvolvimento web front end, utilizando Javascript, JQuery, CSS3, HTML5 e React
                    </p>
                    <p className="date">Período: julho/2014 a agosto/2018</p>
                    <p>
                        Instalação, configuração e suporte a aplicações e sistemas Windows, Mac OS e Linux; orientação a usuários, infraestrutura (passagem de cabeamento de rede), manutenção de hardware, usuários do Active Directory, impressoras
                    </p>
               </section>

               <section>
                    <figure>
                        <img src={ WizardLogo } />
                        <figcaption>Wizard</figcaption>
                    </figure>
                    <p className="date">Período: janeiro/2014 a junho/2014</p>
                    <p>
                        Ministrar aulas de inglês, nível básico a avançado. Aplicação e correção de provas e atividades
                    </p>
               </section>

               <section>
                    <figure>
                        <img src={ GloboLogo } />
                        <figcaption>Globo</figcaption>
                    </figure>
                    <p className="date">Período: abril/2013 a dezembro/2013</p>
                    <p>
                        Pesquisa e desenvolvimento de soluções para TV. Neste período, foram feitas melhorias em um sistema interno de streaming da emissora e desenvolvida uma aplicação em C# para gerenciar arquivos .XML e alimentá-lo com informações das transmissões
                    </p>
               </section>

               <section>
                    <figure>
                        <img src={ StefaniniLogo } />
                        <figcaption>Stefanini</figcaption>
                    </figure>
                    <p className="date">Período: março/2012 a março/2013</p>
                    <p>
                        Suporte a sistemas e usuários da rede Carrefour. Orientações, correção e reenvio de notas fiscais, abertura de chamados em inglês para o nível 3 (na França)
                    </p>
               </section>
            </article>
        )
    }
}

export class Skills extends React.Component{
    render(){
        return(
            <article>
                <h1>Competências e conhecimentos</h1>
            </article>
        )
    }
}

export class Contact extends React.Component{
    render(){
        return(
            <article id="contact">
                <h1>Contato</h1>
                <section>
                    <h2>E-mails</h2>
                        <p>
                            <a href="mailto:nelsonsbf@protonmail.com">nelsonsbf@protonmail.com</a>
                        </p>
                        <p>
                            <a href="mailto:nelsonsbf@outlook.com">nelsonsbf@outlook.com</a>
                        </p>
                </section>
                <section>
                    <h2>Telefones/Whatsapp/Telegram</h2>
                    <p className="phone">
                        <span id="logo-claro" className="logo-small"></span>(11)99362-0453
                    </p>
                    <p className="phone">
                        <span id="logo-tim" className="logo-small"></span>(11)97752-7574
                    </p>
                </section>
            </article>
        )
    }
}

export class About extends React.Component{
    render(){
        return(
            <h1>Sobre</h1>
        )
    }
}