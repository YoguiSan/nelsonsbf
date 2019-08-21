import React from 'react';
import {
  // Dropdown,
  Navbar,
  Nav,
  NavDropdown,
} from 'react-bootstrap';

import { connect } from 'react-redux';
import './top-menu.scss';

class TopMenu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobileMenuOpen: false,
    };
  }

  render() {
    const {
      interface: {
        selectedDisplay: {
          theme,
        },
      },
    } = this.props;

    return (
      <header className={theme}>
        <Navbar expand="lg">
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mr-auto">
              <Nav.Link href="/">Página inicial</Nav.Link>
              <Nav.Link href="/experiences">Experiências</Nav.Link>
              <Nav.Link href="/skills">Habilidades</Nav.Link>
              <NavDropdown
                title="Projetos"
                id="menu-dropdown-projects"
              >
                <NavDropdown.Item href="/projects/web">Web</NavDropdown.Item>
                <NavDropdown.Item href="/projects/music">Música</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="/contact">Contato</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </header>
    );
  }
}

const mapStateToProps = (state) => ({
  interface: state.interfaceState,
});

export default connect(mapStateToProps)(TopMenu);
