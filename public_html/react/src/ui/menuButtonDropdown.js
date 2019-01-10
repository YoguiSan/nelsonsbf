import React from 'react';

export default class MenuButtonDropdown extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            showDropdown: false
        }
        this.toggleDropdown = this.toggleDropdown.bind(this)
        const keys = Object.keys(this.props.hrefList)
        this.list = []
        for(var i = 0; i < keys.length; i++){
            this.list[i] = <li><a href={this.props.hrefList[keys[i]]}>{ keys[i] }</a></li>
        }
    }

    toggleDropdown(){
        this.setState({
            showDropdown: !this.state.showDropdown
        })
    }

    render(){
        return(
            <li><a href="#" onClick={ this.toggleDropdown }>{ this.props.name }</a>
                { this.state.showDropdown ? <ul>{ this.list }</ul> : null }
            </li>
        )
    }
}