import React, { Component } from 'react';

export default class MobileMenuButton extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return <button onClick={ this.props.onClick } id='mobile-menu'>&#9776;</button>
    }
}