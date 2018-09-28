import React, { Component } from 'react';
import MainImage from '../img/me.jpeg';
import TVCulturaLogo from '../img/tvcultura.jpg'
import WizardLogo from "../img/wizard-logo-escola.png"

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
                    <p class="date">Período: agosto/2018 em diante</p>
                    <p>
                        Desenvolvimento web front end, utilizando Javascript, JQuery, CSS3, HTML5 e React
                    </p>
                    <p class="date">Período: julho/2014 a agosto/2018</p>
                    <p>
                        Suporte técnico a usuários e sistemas Windows, Linux e Mac OS; instalação e configuração de softwares e sistemas operacionais, orientaçoões, manutenção de contas e grupos no Active Directory, cabeamento de rede
                    </p>
               </section>

               <section>
                    <figure>
                        <img src={ WizardLogo } />
                        <figcaption>Wizard</figcaption>
                    </figure>
                    <p class="date">Período: julho/2014 a agosto/2018</p>
                    <p>
                        Suporte técnico a usuários e sistemas Windows, Linux e Mac OS; instalação e configuração de softwares e sistemas operacionais, orientaçoões, manutenção de contas e grupos no Active Directory, cabeamento de rede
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