import React, { Component } from "react";
import Button from "./menuButton";
import ButtonDropdown from "./menuButtonDropdown";
import MobileMenuButton from "./mobileMenuButton";

class MenuTop extends React.Component{
    constructor(){
        super();
    }
    componentDidMount(){
        
    }
    render(){
        const menu = <nav id="menu">
        <ul>
            <Button href="#main" name="Principal" />
            <Button href="#experiences" name="Experiências profissionais" />
            <Button href="#skills" name="Competências e conhecimentos" />
            <Button href="#contact" name="Contato" />
            <ButtonDropdown name="Projetos" />
            <Button href="#about" name="Sobre" />
        </ul>
    </nav>
        return(
            <header>
                <MobileMenuButton />
                { MobileMenuButton.state.showMenu == true ? menu : null }
            </header>
        )
    }
}

export default MenuTop