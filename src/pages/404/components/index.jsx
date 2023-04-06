import React, { useEffect, useState } from 'react';
import { obterElementoAleatorioArray as getRandomElement } from 'formatadores';

import Windows404 from './windows-explorer';
import Mac404 from './mac';
import Detour404 from './detour';


const All404Components = [
  <Windows404 />,
  <Mac404 />,
  <Detour404 />,
];

const Random404 = () => {
  const [RenderedComponent, setRenderedComponent] = useState(null);

  useEffect(() => setRenderedComponent(getRandomElement(All404Components)), []);

  return RenderedComponent;
};

export default Random404;
