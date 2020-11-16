import React from 'react';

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

      </section>
    </article>
  )
};
