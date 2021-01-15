import React, { useEffect, useState } from 'react';

import Windows404 from './windows-explorer/index';
import Mac404 from './mac/index';

import { getRandomElement } from '../../../utils/arrays';

const All404Components = [
  <Windows404 />,
  <Mac404 />,
];

export default () => {
  const [RenderedComponent, setRenderedComponent] = useState(null);

  useEffect(() => setRenderedComponent(getRandomElement(All404Components)), []);

  return RenderedComponent;
};
