import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  // Dropdown,
  Navbar,
  Nav,
  NavDropdown,
} from 'react-bootstrap';

import './top-menu.scss';

class TopMenu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobileMenuOpen: false,
    };
  }

  render() {
    return (
      <header>
        <Navbar bg="light" expand="lg">
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" />
          <Nav className="mr-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <NavDropdown
              title="Projetos"
            >
              <NavDropdown.Item href="/projects/web">Web</NavDropdown.Item>
              <NavDropdown.Item href="/projects/music">Música</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar>
      </header>
    );
  }
}

export default TopMenu;
