import React from 'react';

import Container from './Container';
import CarouselCardDisplay from '../../../components/CarouselCardDisplay';
import Layout from '../../../components/Layout';

import SiteList from './json/list.json';

const Web = () => (
  <Layout>
    <Container id="projetos-web">
      <CarouselCardDisplay
        list={SiteList}
        target="projetosWeb"
      />
    </Container>
  </Layout>
);

export default Web;
