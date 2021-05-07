import React from 'react';
import {
  // Dropdown,
  Navbar,
  Nav,
  NavDropdown,
} from 'react-bootstrap';
import { Link } from '@reach/router';
// import { useSelector } from 'react-redux';

import Container from './Container';
import OptionsPanel from '../options-panel';

import AllPropTypes from '../../utils/propTypes';

// import './index.scss';

const TopMenu = () => {
  /*
  const {
    interface: {
      selectedDisplay: {
        theme,
      },
    },
  } = useSelector(state => state);
  */

  return (
    <Container>
      <Navbar expand="lg">
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mr-auto">
            <Nav.Link>
              <Link to="/">
                Página inicial
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/experiences">
                Experiências
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/skills">Habilidades</Link>
            </Nav.Link>
            <NavDropdown
              title="Projetos"
              id="menu-dropdown-projects"
            >
              <NavDropdown.Item>
                <Link to="/projects/web">
                  Web
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/projects/music">
                  Música
                </Link>
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link>
              <Link to="/contact">
                Contato
              </Link>
            </Nav.Link>
            <Nav.Link>
              <Link to="/dependencies-list">
                Dependências utilizadas
              </Link>
            </Nav.Link>
          </Nav>
          <OptionsPanel />
        </Navbar.Collapse>
      </Navbar>
    </Container>
  );
};

TopMenu.propTypes = AllPropTypes;

export default TopMenu;
