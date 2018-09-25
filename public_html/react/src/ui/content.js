import React, { Component } from 'react';
import { Main, Experiences, Skills, Contact, About } from '../pages/pages'

class Content extends React.Component{
    constructor(props){
        super(props);
        const components = {
            main: Main,
            experiences: Experiences,
            skills: Skills,
            contact: Contact,
            about: About
        }
        const page = (this.props.page ? this.props.page.substr(1) : "main");
        this.state = { page: components[page] }
    };
    render(){
        return(
            <main>
                { React.createElement(this.state.page, null) }
            </main>
        )
    }
}

export default Content