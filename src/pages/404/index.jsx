import React from 'react';
import { Container } from 'react-bootstrap';

import Windows404 from './components/windows-explorer/index';

import './index.scss';

export default () => {
  return (
    <Container>
      <article id="404">
        {Windows404}
      </article>
    </Container>
  );
}
