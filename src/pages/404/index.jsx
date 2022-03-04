import React from 'react';
import { Grid } from 'pure-ui-react';

import Container404 from './Container';
import Random404Component from './components';

import Layout from '../../components/Layout';

const Page404 = () => (
  <Layout>
    <Container404 id="page404">
      <Grid>
        <Random404Component />
      </Grid>
    </Container404>
  </Layout>
);

export default Page404;
