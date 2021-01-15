import React, { useState } from 'react';
import { withRouter } from 'react-router-dom';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons';

import { getRandomElement } from '../../../../utils/arrays';
import Quotes404 from '../../utils/quotes404.json';

import './index.scss';

const Windows404 = (props) => {
  const [randomQuote, setRandomQuote] = useState();
  const { history } = props;

  useState(() => (setRandomQuote(getRandomElement(Quotes404))), []);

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
            {randomQuote}
          </span>
        </div>
      </section>
    </article>
  );
};

export default withRouter(Windows404);
