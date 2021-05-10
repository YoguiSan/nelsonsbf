import React from 'react';
import { element } from 'prop-types';

import Container from './Container';
import Footer from '../footer';
import TopMenu from '../top-menu';

const Layout = ({ children }) => (
  <Container>
    <TopMenu />
    {children}
    <Footer />
  </Container>
);

Layout.propTypes = {
  children: element.isRequired,
};

export default Layout;
