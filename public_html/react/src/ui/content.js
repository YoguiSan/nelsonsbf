import React, { Component } from 'react';
import { Main, Contact, Skills } from '../pages/pages'

class Content extends React.Component{
    constructor(props){
        super(props);
        const components = {
            main: Main,
            contact: Contact,
            skills: Skills
        }
        //const page = this.props.page ? this.props.page.charAt(1).toUpperCase() + this.props.page.substr(2) : "Index";
        console.log(components);
        const page = (this.props.page ? this.props.page.substr(1) : "main");
        console.log(page);
        this.state = { page: components[page] }
        console.log(this.state.page);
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