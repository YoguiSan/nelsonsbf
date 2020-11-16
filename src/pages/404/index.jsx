import React from 'react';
import { Container } from 'react-bootstrap';

import Windows404 from './components/windows-explorer/index';

import './index.scss';

export default () => {
  return (
    <main id="404">
      <Container>
        <Windows404 />
      </Container>
    </main>
  );
}
