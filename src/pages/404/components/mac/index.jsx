import React, { useState } from 'react';
import { withRouter } from 'react-router-dom';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import { obterElementoAleatorioArray as getRandomElement } from 'formatadores';

import Quotes404 from '../../utils/quotes404.json';
import Quotes404Button from '../../utils/quotes404Button.json';

import './index.scss';

const Mac404 = (props) => {
  const [randomQuote, setRandomQuote] = useState();
  const [randomButtonQuote, setRandomButtonQuote] = useState();
  const { history } = props;

  useState(() => (setRandomQuote(getRandomElement(Quotes404))), []);
  useState(() => (setRandomButtonQuote(getRandomElement(Quotes404Button))), []);

  return (
    <article id="mac-404">
      <section id="mac-404-header">
        <button
          type="button"
          id="mac-404-header-close"
          onClick={() => history.push('/')}
        />
        <button
          type="button"
          className="mac-404-header-button-deactivated"
        />
        <button
          type="button"
          className="mac-404-header-button-deactivated"
        />
        <p id="mac-404-header-title">
          {
            randomQuote === 'Ok.'
              ? randomQuote
              : 'Página não encontrada'
          }
        </p>
      </section>
      <section id="mac-404-body">
        <div className="mac-404-text-container">
          <Icon
            icon={faExclamationTriangle}
            size="lg"
            color="#fbdf62"
          />
          <span className="mac-404-text">
            {randomQuote}
          </span>
          <button
            type="button"
            id="mac-404-ok-button"
            onClick={() => history.push('/')}
            className={randomButtonQuote?.length > 10 && 'wide'}
          >
            {
              randomQuote === 'Ok.' ? 'Ok' : randomButtonQuote
            }
          </button>
        </div>
      </section>
    </article>
  );
};

export default withRouter(Mac404);
