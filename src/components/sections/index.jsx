import React, { useEffect, useState } from 'react';
import { obterPosicaoRolagem } from 'formatadores';

function SectionContainer({
  id,
  component,
  changeBackground,
  backgroundIndex,
  background,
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
    console.log('valid');
    return React.cloneElement(component, {
      focused,
      background,
      id,
    });
  }

  console.log(renderComponent);

  return (
    <>
      {renderComponent}
    </>
  );
}

export default SectionContainer;
