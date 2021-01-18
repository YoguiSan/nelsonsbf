import React from 'react';
import {
  // Dropdown,
  Navbar,
  Nav,
  NavDropdown,
} from 'react-bootstrap';
import { connect } from 'react-redux';

import OptionsPanel from '../options-panel';

import AllPropTypes from '../../utils/propTypes';

import './index.scss';

const TopMenu = (props) => {
  const {
    interface: {
      selectedDisplay: {
        theme,
      },
    },
  } = props;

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
            <Nav.Link href="/dependencies-list">Dependências utilizadas</Nav.Link>
          </Nav>
          <OptionsPanel />
        </Navbar.Collapse>
      </Navbar>
    </header>
  );
};

TopMenu.propTypes = AllPropTypes;
const mapStateToProps = state => ({
  interface: state.interfaceState,
});

export default connect(mapStateToProps)(TopMenu);
