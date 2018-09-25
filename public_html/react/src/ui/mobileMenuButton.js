import React, { Component } from 'react';

export default class MobileMenuButton extends React.Component{
    constructor(){
        super();
        this.state = { showMenu: false }
    }
    componentDidMount(){
        this.setState({ showMenu: false })
    }
    toggleMenu(event){
        event.preventDefault();
        this.setState({ showMenu: !this.showMenu })
    }
    render(){
        return <button onClick={ this.toggleMenu } id='mobile-menu'>&#9776;</button>
    }
}