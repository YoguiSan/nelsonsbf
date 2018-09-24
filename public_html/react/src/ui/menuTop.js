import React, { Component } from "React";
import Button from "menuButton";
import ButtonDropdown from "menuButtonDropdown";

render(){
    <nav>
        <ul>
            <Button href="#index" name="Principal" />
            <Button href="#experiences" name="Experiências profissionais" />
            <Button href="#skills" name="Competências e conhecimentos" />
            <Button href="#contact" name="Contato" />
            <ButtonDropdown name="Projetos" />
            <Button href="#about" name="Sobre" />
        </ul>
    </nav>
}