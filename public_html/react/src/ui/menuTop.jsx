import React, { Component } from "react";
import Button from "./menuButton";
import ButtonDropdown from "./menuButtonDropdown";
import MobileMenuButton from "./mobileMenuButton";

class MenuTop extends React.Component{
    constructor(){
        super();
        this.state = ({ 
            showMenu: false,
            screenWidth: document.body.clientWidth,
            darkMode: false
        })
        this.showMenu = this.showMenu.bind(this)
        this.setWidth = this.setWidth.bind(this)
        this.toggleDark = this.toggleDark.bind(this)
        this.projectsLinks = {
            "Música": "music",
            "Web": "web",
            "Outros": "other"
        }
    }

    componentDidMount(){
        this.setWidth()
        window.addEventListener("resize", this.setWidth)
    }

    shouldComponentUpdate(nextProps, nextState){
        if((nextState.screenWidth !== this.state.screenWidth) ||
        (nextState.showMenu !== this.state.showMenu) ||
        (nextState.darkMode !== this.state.darkMode))
            return true
        return false
    }

    toggleDark(){
        document.body.classList.toggle("dark")
        this.setState({
            darkMode: !this.state.darkMode
        })
    }

    setWidth(){
        this.setState({ screenWidth: window.outerWidth })
    }

    showMenu(){
        this.setState({ showMenu: !this.state.showMenu })
    }

    render(){
        console.log(`Largura do documento: ${ this.state.screenWidth }px; showMenu: ${ this.state.showMenu }`)
        const menu = (<nav id="menu">
            <ul>
                <Button href="main" name="Principal" />
                <Button href="experiences" name="Experiências profissionais" />
                <Button href="skills" name="Competências e conhecimentos" />
                <Button href="contact" name="Contato" />
                <ButtonDropdown name="Projetos" hrefList={ this.projectsLinks } />
                { /*<Button href="about" name="Sobre" /> */ }
                <Button href="http://nelsonsbf.tk/?no-redirect=true" name="Site antigo (Javascript + JQuery)" />
                <Button href="http://nelsonsbf.tk/wordpress" name="Site em Wordpress" />
                <button onClick={() => this.toggleDark()}>{ this.state.darkMode ? "Modo claro" : "Modo escuro" }</button>
            </ul>
        </nav>)
        return(
            <header>
                { this.state.screenWidth < 561 ? <MobileMenuButton onClick={ this.showMenu } /> : null }
                { (this.state.showMenu === true || this.state.screenWidth > 560 ? menu : null) }
            </header>
        )
    }
}

export default MenuTop