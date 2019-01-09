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
    }

    componentDidMount(){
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
        this.setState({ screenWidth: document.body.clientWidth })
    }

    showMenu(){
        this.setState({ showMenu: !this.state.showMenu })
    }

    render(){
        console.log(`Largura do documento: ${ document.body.clientWidth }px; showMenu: ${ this.state.showMenu }`)
        const menu = (<nav id="menu">
            <ul>
                <Button href="/main" name="Principal" />
                <Button href="/experiences" name="Experiências profissionais" />
                <Button href="/skills" name="Competências e conhecimentos" />
                <Button href="/contact" name="Contato" />
                <ButtonDropdown name="Projetos" />
                { /*<Button href="#about" name="Sobre" /> */ }
                <Button href="http://nelsonsbf.tk/wordpress" name="Site em Wordpress" />
                <button onClick={() => this.toggleDark()}>{ this.state.darkMode ? "Modo claro" : "Modo escuro" }</button>
            </ul>
        </nav>)
        return(
            <header>
                { document.documentElement.clientWidth < 561 ? <MobileMenuButton onClick={ this.showMenu } /> : null }
                { (this.state.showMenu === true || document.documentElement.clientWidth > 560 ? menu : null) }
            </header>
        )
    }
}

export default MenuTop