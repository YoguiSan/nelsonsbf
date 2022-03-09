import React from 'react';
import { TopMenu, Loader } from 'pure-ui-react';
import { element } from 'prop-types';

import { NavItems } from '../../assets/json';
import Config from '../../config';

import Container from './Container';
// import Footer from '../footer';

import Colors from '../../utils/colors';

import SEO from '../seo';
import { useSelector } from 'react-redux';

const { language } = Config;

function Layout({ children }) {
  const {
    interfaceState: {
      loading,
    },
  } = useSelector((state) => state);

  return (
    <Container>
      <SEO />
      <Loader
        open={loading}
      />
      <TopMenu
        menuBorderBottom="none"
        menuItems={NavItems[language?.toUpperCase().replace('-', '_')]}
        menuItemWidth={10}
        unit="rem"
        background={Colors.glass}
        menuDropdownBackground="white"
        menuItemBackground="none"
      />
      {children}
      {/* <Footer /> */}
    </Container>
  );
}

Layout.propTypes = {
  children: element.isRequired,
};

export default Layout;
