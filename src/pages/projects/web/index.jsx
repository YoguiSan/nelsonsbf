import React from 'react';
import CarouselCardDisplay from '../../../components/CarouselCardDisplay';

import SiteList from './json/list.json';

const Web = () => (
  <main id="projetos-web">
    <CarouselCardDisplay
      list={SiteList}
      target="projetosWeb"
    />
  </main>
);

export default Web;
