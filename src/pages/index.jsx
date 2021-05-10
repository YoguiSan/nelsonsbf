import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import Container from './Container';

import Layout from '../components/Layout';
import FallbackComponent from '../components/fallback-component';
import Routes from '../router';

import 'bootstrap/dist/css/bootstrap.css';

const Index = () => (
  <Container>
    <ErrorBoundary
      FallbackComponent={FallbackComponent}
    >
      <Layout>
        <Routes />
      </Layout>
    </ErrorBoundary>
  </Container>
);

export default Index;
