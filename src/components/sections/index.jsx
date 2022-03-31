import React, { useEffect, useState } from 'react';
import { obterPosicaoRolagem } from 'formatadores';
import {
  Button,
} from 'pure-ui-react';

import { SectionContainerProptypes } from './assets/json';

function SectionContainer({
  id,
  component,
  changeBackground,
  backgroundIndex,
  background,
  nextSection,
  nextSectionText = 'Próximo',
  // fontColors,
}) {
  const [focused, setIsFocused] = useState(false);
  const [scroll, setScroll] = useState({});

  useEffect(() => {
    document.addEventListener('scroll', () => {
      if (document.getElementById(id)) setScroll(obterPosicaoRolagem(id));
    });
  }, []);

  useEffect(() => {
    if (
      scroll.scrollY > -200 && scroll.scrollY < scroll.heightElement - 500
    ) {
      setIsFocused(true);
      changeBackground(backgroundIndex);
    } else {
      setIsFocused(false);
    }
  }, [scroll.scrollY]);

  let renderComponent;

  if (React.isValidElement(component)) {
    renderComponent = React.cloneElement(component, {
      focused,
      background,
      id,
    });
  }

  return (
    <>
      {renderComponent}
      {focused && nextSection
        ? (
          <Button
            classes={['next-section']}
            onClick={() => { window.location.href = `#${nextSection}`; }}
            text={nextSectionText}
            variant="contained"
            fontColor="white"
            styles={{
              position: 'fixed',
              right: 0,
              bottom: 0,
              width: 'fit-content',
              '@media (max-width: 480px)': {
                left: 0,
                bottom: '1rem',
                margin: 'auto',
              },
            }}
          />
        ) : ''}
    </>
  );
}

SectionContainer.propTypes = SectionContainerProptypes;

export default SectionContainer;
