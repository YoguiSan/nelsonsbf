import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import Container from './Container';

import TopMenu from '../components/top-menu';
import Footer from '../components/footer';
import FallbackComponent from '../components/fallback-component';
import Routes from '../router';

import 'bootstrap/dist/css/bootstrap.css';
import Layout from '../components/Layout';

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
