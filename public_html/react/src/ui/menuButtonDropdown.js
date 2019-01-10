import React from 'react';

export default class MenuButtonDropdown extends React.Component{
    constructor(props){
        super(props);
        const keys = Object.keys(this.props.hrefList)
        this.list = []
        for(var i = 0; i < keys.length; i++){
            this.list[i] = <li><a href={this.props.hrefList[keys[i]]}>{ keys[i] }</a></li>
        }
    }
    render(){
        return(
            <li><a href="#">{ this.props.name }</a>
                <ul>{ this.list }</ul>
            </li>
        )
    }
}