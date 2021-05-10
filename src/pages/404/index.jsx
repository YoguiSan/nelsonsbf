import React from 'react';
import { Container } from 'react-bootstrap';

import Container404 from './Container';
import Random404Component from './components';

import Layout from '../../components/Layout';

const Page404 = () => (
  <Layout>
    <Container404 id="page404">
      <Container>
        <Random404Component />
      </Container>
    </Container404>
  </Layout>
);

export default Page404;
