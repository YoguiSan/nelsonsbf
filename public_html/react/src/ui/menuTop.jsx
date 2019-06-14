import React from 'react';

import Button from './menuButton';
import ButtonDropdown from './menuButtonDropdown';
import MobileMenuButton from './mobileMenuButton';

class MenuTop extends React.Component {
  constructor() {
    super();
    this.state = ({
      showMenu: false,
      screenWidth: document.body.clientWidth,
      darkMode: false,
    });
    this.showMenu = this.showMenu.bind(this);
    this.setWidth = this.setWidth.bind(this);
    this.toggleDark = this.toggleDark.bind(this);
    this.projectsLinks = {
      Música: 'music',
      Web: 'web',
      Outros: 'other',
    };
  }

  componentDidMount() {
    this.setWidth();
    window.addEventListener('resize', this.setWidth);
  }

  shouldComponentUpdate(nextProps, nextState) {
    const {
      screenWidth,
      showMenu,
      darkMode,
    } = this.state;
    if ((nextState.screenWidth !== screenWidth)
    || (nextState.showMenu !== showMenu)
    || (nextState.darkMode !== darkMode)) return true;
    return false;
  }

  setWidth() {
    this.setState({ screenWidth: window.outerWidth });
  }

  showMenu() {
    const {
      showMenu,
    } = this.state;
    this.setState({ showMenu: !showMenu });
  }

  toggleDark() {
    const {
      darkMode,
    } = this.state;

    document.body.classList.toggle('dark');
    this.setState({
      darkMode: !darkMode,
    });
  }

  render() {
    const {
      screenWidth,
      showMenu,
      darkMode,
    } = this.state;
    console.log(`Largura do documento: ${screenWidth}px; showMenu: ${showMenu}`);
    const menu = (
      <nav id="menu">
        <ul>
          <Button href="main" name="Principal" />
          <Button href="experiences" name="Experiências profissionais" />
          <Button href="skills" name="Competências e conhecimentos" />
          <Button href="contact" name="Contato" />
          <ButtonDropdown name="Projetos" hrefList={this.projectsLinks} />
          { /* <Button href="about" name="Sobre" /> */ }
          <Button href="http://nelsonsbf.tk/?no-redirect=true" name="Site antigo (Javascript + JQuery)" />
          <Button href="http://nelsonsbf.tk/wordpress" name="Site em Wordpress" />
          <button type="button" onClick={() => this.toggleDark()}>{ darkMode ? 'Modo claro' : 'Modo escuro' }</button>
        </ul>
      </nav>
    );
    return (
      <header>
        { screenWidth < 561 ? <MobileMenuButton onClick={this.showMenu} /> : null }
        { (showMenu === true || screenWidth > 560 ? menu : null) }
      </header>
    );
  }
}

export default MenuTop;
