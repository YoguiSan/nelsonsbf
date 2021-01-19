import React, { useEffect, useState } from 'react';

import Windows404 from './windows-explorer';
import Mac404 from './mac';
import Detour404 from './detour';

import { getRandomElement } from '../../../utils/arrays';

const All404Components = [
  <Windows404 />,
  <Mac404 />,
  <Detour404 />,
];

export default () => {
  const [RenderedComponent, setRenderedComponent] = useState(null);

  useEffect(() => setRenderedComponent(getRandomElement(All404Components)), []);

  return RenderedComponent;
};
