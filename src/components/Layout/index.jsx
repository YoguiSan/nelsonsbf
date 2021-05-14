import React from 'react';
import { element } from 'prop-types';

import Container from './Container';
import TopMenu from '../top-menu';
import Footer from '../footer';
import SEO from '../seo';

const Layout = ({ children }) => {
  return (
    <Container>
      <SEO />
      <TopMenu />
      {children}
      <Footer />
    </Container>
  );
};

Layout.propTypes = {
  children: element.isRequired,
};

export default Layout;
