import React, { Component } from 'react';
import Routes from "../routes"
import "../utils/pixlee_widget_1_0_0.js"

class Content extends React.Component{
    constructor(props){
        super(props);       
        //this.setState({ page: components[page] });
    };
    componentDidMount(){
        try{
            Pixlee.init({apiKey:'T0wE9UJY3HECgdVTFZwV'});Pixlee.addSimpleWidget({widgetId:'12906'});
        }
        catch(ex){
            console.log(ex)
        }
    };
    render(){
        return(
            <main>
                <Routes />
            </main>
        )
    }
}

export default Content