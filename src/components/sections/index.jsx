import React, { useEffect, useState } from 'react';
import { obterPosicaoRolagem } from 'formatadores';
import {
  Button,
} from 'pure-ui-react';

import { SectionContainerProptypes } from './assets/json';

import Breakpoints from '../../assets/json/breakpoints.json';

function SectionContainer({
  id,
  component,
  changeBackground,
  backgroundIndex,
  background,
  nextSection,
  nextSectionText = '↓',
  // fontColors,
}) {
  const [focused, setIsFocused] = useState(id === 'start');
  const [scroll, setScroll] = useState({
    scrollY: 0,
  });

  const misbehaving = [
    'experiences',
  ];

  useEffect(() => {
    document.addEventListener('scroll', () => {
      if (document.getElementById(id)) setScroll(obterPosicaoRolagem(id));
    });
  }, []);

  useEffect(() => {
    setTimeout(() => {

    }, 100);
    if (
      scroll.scrollY > -200 && scroll.scrollY < scroll.heightElement - (
        misbehaving.includes(id)
          ? 0
          : 500
      )
    ) {
      if (!focused) {
        setIsFocused(true);
        changeBackground(backgroundIndex);
      }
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
            variant="outlined"
            fontColor="black"
            styles={{
              padding: '.2rem',
              position: 'fixed',
              right: '1rem',
              bottom: '1rem',
              width: 'fit-content',
              [`@media (max-width: ${Breakpoints.medium}px)`]: {
                left: 0,
                right: 0,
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
