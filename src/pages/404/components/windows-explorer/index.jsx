import React from 'react';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons';

import './index.scss';

export default (props) => {
  const { history } = props;
  return (
    <article id="windows-404">
      <section id="windows-404-header">
        <p id="windows-404-header-title">Página não encontrada</p>
        <button
          type="button"
          id="windows-404-header-close"
          onClick={() => history.push('/')}
        >
          X
        </button>
      </section>
      <section id="windows-404-body">
        <div className="windows-404-text-container">
          <Icon
            icon={faTimesCircle}
            size="lg"
            color="red"
          />
          <span className="windows-404-text">
            Página não encontrada
          </span>
        </div>
      </section>
    </article>
  )
};
