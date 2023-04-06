import React from 'react';

import Container from './Container';
import CarouselCardDisplay from '../../../CarouselCardDisplay';

import SiteList from './json/list.json';

const Web = () => (
  <Container id="projetos-web">
    <CarouselCardDisplay
      list={SiteList}
      target="projetosWeb"
    />
  </Container>
);

export default Web;
