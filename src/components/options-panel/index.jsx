import React from 'react';
import {
  NavDropdown,
} from 'react-bootstrap';
import { useSelector } from 'react-redux';

import AllPropTypes from '../../utils/propTypes';

import './index.scss';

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
  );
};

OptionsPanel.propTypes = AllPropTypes;

export default OptionsPanel;
