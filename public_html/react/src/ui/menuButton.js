import React from "React";

class MenuButton{
    render(){
        return(
            <li>
                <a href={ this.props.href }>{ this.props.name }</a>
            </li>
        )
    }
}

export default MenuButton