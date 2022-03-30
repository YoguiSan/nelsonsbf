import React from 'react';
import { TopMenu, Loader, Message } from 'pure-ui-react';
import { element } from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';

import { NavItems } from '../../assets/json';
import Config from '../../config';

import {
  Creators as InterfaceCreators,
} from '../../stores/ducks/interface';

import Container from './Container';
// import Footer from '../footer';

import Colors from '../../utils/colors';

import SEO from '../seo';

const { language } = Config;

function Layout({ children }) {
  const {
    interfaceState: {
      loading,
      message = {},
    },
  } = useSelector((state) => state);

  const { clearMessage } = InterfaceCreators;
  const dispatch = useDispatch();

  return (
    <Container>
      <SEO />
      <Message
        text={message.text}
        type={message.messageType}
        timeout={message.timeout}
        handleClose={() => dispatch(clearMessage())}
      />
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
