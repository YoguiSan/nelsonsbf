import React from 'react';
import {
  NavDropdown,
} from 'react-bootstrap';
import { useSelector } from 'react-redux';

import Container from './Container';

import AllPropTypes from '../../utils/propTypes';

const OptionsPanel = () => {
  const {
    interface: interfaceState = {
      selectedDisplay: {},
    },
    changeTheme,
  } = useSelector(state => state);

  const {
    selectedDisplay: {
      theme,
    },
  } = interfaceState;

  return (
    <Container>
      <NavDropdown
        title="&#9881;"
        id="menu-dropdown-options"
      >
        <NavDropdown.Header>Temas</NavDropdown.Header>
        <NavDropdown.Item>
          <button
            type="button"
            className={`theme-selector ${theme === 'glass'
              ? 'active'
              : null
            }`}
            onClick={() => changeTheme('glass')}
          >
            Tema padrão (Vidro)
          </button>
        </NavDropdown.Item>
        <NavDropdown.Item>
          <button
            type="button"
            disabled
            onClick={() => null}
          >
            Por enquanto é só isso
          </button>
        </NavDropdown.Item>
      </NavDropdown>
    </Container>
  );
};

OptionsPanel.propTypes = AllPropTypes;

export default OptionsPanel;
