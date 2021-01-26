import React, { useState } from 'react';
import { withRouter } from 'react-router-dom';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import { obterElementoAleatorioArray as getRandomElement } from 'formatadores';

import Quotes404 from '../../utils/quotes404.json';
import Quotes404Button from '../../utils/quotes404Button.json';

import './index.scss';

const Windows404 = (props) => {
  const [randomQuote, setRandomQuote] = useState();
  const [randomButtonQuote, setRandomButtonQuote] = useState();
  const { history } = props;

  useState(() => (setRandomQuote(getRandomElement(Quotes404))), []);
  useState(() => (setRandomButtonQuote(getRandomElement(Quotes404Button))), []);

  return (
    <article id="windows-404">
      <section id="windows-404-header">
        <p id="windows-404-header-title">
          {
            randomQuote === 'Ok.'
              ? randomQuote
              : 'Página não encontrada'
          }
        </p>
        <button
          type="button"
          id="windows-404-header-close"
          onClick={() => history.push('/')}
        >
          X
        </button>
      </section>
      <section
        id="windows-404-body"
        className={randomQuote?.length >= 40 && 'tall'}
      >
        <div className="windows-404-text-container">
          <Icon
            icon={faTimesCircle}
            size="lg"
            color="red"
          />
          <span className="windows-404-text">
            {randomQuote}
          </span>
          <button
            type="button"
            id="windows-404-ok-button"
            className={randomButtonQuote?.length > 10 && 'wide'}
            onClick={() => history.push('/')}
          >
            {
              randomQuote === 'Ok.'
                ? (
                  'Ok'
                )
                : randomButtonQuote
            }
          </button>
        </div>
      </section>
    </article>
  );
};

export default withRouter(Windows404);
