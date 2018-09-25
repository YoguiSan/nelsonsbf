import React, { Component } from 'react';
import MainImage from '../img/me.jpeg';

export class Main extends React.Component{
    render(){
        return(
            <figure>
                <img src={ MainImage } />
                <figcaption>Nelson Salles de Barros Filho</figcaption>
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
            <h1>Competências e conhecimentos</h1>
        )
    }
}

export class Contact extends React.Component{
    render(){
        return(
            <h1>Contato</h1>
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