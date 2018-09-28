import React, { Component } from 'react';
import MainImage from '../img/me.jpeg';

export class Main extends React.Component{
    render(){
        return(
            <figure>
                <img src={ MainImage } />
                <figcaption>Este site é feito em React</figcaption>
            </figure>
        )
    }
}

export class Experiences extends React.Component{
    render(){
        return(
            <h1>Experiência profissional</h1>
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