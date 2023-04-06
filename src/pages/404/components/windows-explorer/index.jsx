import React, { useState } from 'react';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import { obterElementoAleatorioArray as getRandomElement } from 'formatadores';

import Container from './Container';

import Quotes404 from '../../utils/quotes404.json';
import Quotes404Button from '../../utils/quotes404Button.json';

const Windows404 = (props) => {
  const [randomQuote, setRandomQuote] = useState();
  const [randomButtonQuote, setRandomButtonQuote] = useState();
  const { history } = props;

  useState(() => (setRandomQuote(getRandomElement(Quotes404))), []);
  useState(() => (setRandomButtonQuote(getRandomElement(Quotes404Button))), []);

  return (
    <Container id="windows-404">
      <section id="windows-404-header">
        <p id="windows-404-header-title">
          {
            randomQuote === 'Ok.'
              ? randomQuote
              : 'Página não encontrada'
          }
        </p>
        <a
          id="windows-404-header-close"
          href="/"
        >
          X
        </a>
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
          <a
            id="windows-404-ok-button"
            className={randomButtonQuote?.length > 10 && 'wide'}
            href="/"
          >
            {
              randomQuote === 'Ok.'
                ? (
                  'Ok'
                )
                : randomButtonQuote
            }
          </a>
        </div>
      </section>
    </Container>
  );
};

export default Windows404;
