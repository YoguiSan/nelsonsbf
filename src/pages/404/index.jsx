import React from 'react';
import { Container } from 'react-bootstrap';

import Random404Component from './components';

import './index.scss';

export default () => {
  return (
    <main id="404">
      <Container>
        <Random404Component />
      </Container>
    </main>
  );
};
