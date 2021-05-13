import React from 'react';
import { element } from 'prop-types';
import { useSelector } from 'react-redux';

import Container from './Container';
import TopMenu from '../top-menu';
import Footer from '../footer';

const Layout = ({ children }) => {
  const { interfaceState = {} } = useSelector(state => state);

  return (
    <Container>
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
