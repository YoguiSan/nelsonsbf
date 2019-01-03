import React, { Component } from 'react';
import { Main, Experiences, Skills, Contact, About } from '../pages/pages';
import HashChange from 'react-hashchange';
import "../utils/pixlee_widget_1_0_0.js"

const components = {
    main: Main,
    experiences: Experiences,
    skills: Skills,
    contact: Contact,
    about: About
}

class Content extends React.Component{
    constructor(props){
        super(props);       
        const page = (this.props.page ? this.props.page.substr(1) : "main");
        this.state = { page: components[page] }
        //this.setState({ page: components[page] });
    };
    componentDidMount(){
        console.log("Pixlee.init()")
        Pixlee.init({apiKey:'T0wE9UJY3HECgdVTFZwV'});Pixlee.addSimpleWidget({widgetId:'12906'});
    };
    render(){
        return(
            <main>
                <HashChange onChange ={({ hash }) => /*location.reload()*/ this.setState({ page: components[location.hash.substr(1)] }) } />
                { React.createElement(this.state.page, null) }
            </main>
        )
    }
}

export default Content