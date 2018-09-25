import React, { Component } from "react";

class MenuButton extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return(
            <li>
                <a href={ this.props.href }>{ this.props.name }</a>
            </li>
        )
    }
}

export default MenuButton