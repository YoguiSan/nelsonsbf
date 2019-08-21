import React from 'react';
import { connect } from 'react-redux';

import { changeTheme } from '../../stores/actions/interface-actions';

export const OptionsPanel = (props) => {
  const {
    interface: {
      selectedDisplay: {
        theme,
      },
    },
  } = props;

  return (
    <nav id="options-panel">
      <ul>
        <li>
          <button
            className={`theme-selector ${theme === 'glass'
              ? 'active'
              : null 
            }`}
            onClick={() => changeTheme('glass')}
          >
            Tema padrão (Vidro)
          </button>
        </li>

        <li>
          <button
            className={`theme-selector ${theme === 'wood'
              ? 'active'
              : null 
            }`}
            onClick={() => changeTheme('wood')}
          >
            Madeira
          </button>
        </li>
      </ul>
    </nav>
  );
}



export default OptionsPanel;
