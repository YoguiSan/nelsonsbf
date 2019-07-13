import React from 'react';
import { Menu, Dropdown } from 'semantic-ui-react';

import './top-menu.scss';

class TopMenu extends React.Component  {
  constructor(props) {
    super(props);
    this.state = {
      mobileMenuOpen: false,
    };
  }

  render() {
    return (
      <header>
        <Menu>
          <Menu.Item
            name="home"
            href="/"
          >
            Home
          </Menu.Item>

          <Menu.Item
            name="experiences"
            href="/experiences"
          >
            Experiências profissionais
          </Menu.Item>

          <Menu.Item
            name="skills"
            href="/skills"
          >
            Competências profissionais
          </Menu.Item>

          <Menu.Item
            name="contact"
            href="/contact"
          >
            Contato
          </Menu.Item>

          <Menu.Item>
            <Dropdown />
          </Menu.Item>
        </Menu>
      </header>
    );
  }
}

export default TopMenu;