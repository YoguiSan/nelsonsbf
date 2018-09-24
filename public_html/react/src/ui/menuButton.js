import React, { Component } from "React";

class MenuButton extends React.Component{
    render(){
        return(
            <li>
                <a href={ this.props.href }>{ this.props.name }</a>
            </li>
        )
    }
}

export default MenuButton