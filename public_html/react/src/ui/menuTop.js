import React, { Component } from "react";
import Button from "./menuButton";
import ButtonDropdown from "./menuButtonDropdown";
import MobileMenuButton from "./mobileMenuButton"

class MenuTop extends React.Component{
    render(){
        return(
            <header>
                <MobileMenuButton />
                <nav>
                    <ul>
                        <Button href="#main" name="Principal" />
                        <Button href="#experiences" name="Experiências profissionais" />
                        <Button href="#skills" name="Competências e conhecimentos" />
                        <Button href="#contact" name="Contato" />
                        <ButtonDropdown name="Projetos" />
                        <Button href="#about" name="Sobre" />
                    </ul>
                </nav>
            </header>
        )
    }
}

export default MenuTop