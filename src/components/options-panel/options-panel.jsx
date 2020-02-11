import React from 'react';
import { connect } from 'react-redux';
import {
  NavDropdown,
} from 'react-bootstrap';
import { bindActionCreators } from 'redux';

// import { changeTheme } from '../../stores/actions/interface-actions';

import { Creators as interfaceActions } from '../../stores/ducks/interface';

import AllPropTypes from '../../utils/propTypes';

import './options-panel.scss';

const OptionsPanel = (props) => {
  const {
    interface: {
      selectedDisplay: {
        theme,
      },
    },
    changeTheme,
  } = props;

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
          className={`theme-selector ${theme === 'wood'
            ? 'active'
            : null
          }`}
          onClick={() => changeTheme('wood')}
        >
          Madeira
        </button>
      </NavDropdown.Item>
      <NavDropdown.Item>
        <button
          type="button"
          className={`theme-selector ${theme === 'bricks'
            ? 'active'
            : null
          }`}
          onClick={() => changeTheme('bricks')}
        >
          Tijolos
        </button>
      </NavDropdown.Item>
    </NavDropdown>
  );
};

OptionsPanel.propTypes = AllPropTypes;

const mapStateToProps = state => ({
  interface: state.interfaceState,
});

const mapDispatchToProps = dispatch => bindActionCreators({
  ...interfaceActions,
}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(OptionsPanel);
