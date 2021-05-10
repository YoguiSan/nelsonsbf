import React from 'react';

import CarouselCardDisplay from '../../../components/CarouselCardDisplay';
import Layout from '../../../components/Layout';

import SiteList from './json/list.json';

const Web = () => (
  <Layout>
    <main id="projetos-web">
      <CarouselCardDisplay
        list={SiteList}
        target="projetosWeb"
      />
    </main>
  </Layout>
);

export default Web;
