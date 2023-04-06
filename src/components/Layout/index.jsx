import React, { useEffect, useState } from 'react';
import { TopMenu, Loader, Message } from 'pure-ui-react';
import { element } from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { adicionarListenerTeclas, obterElementoAleatorioArray } from 'formatadores';

import { NavItems, LoadingLogos } from '../../assets/json';

import Config from '../../config';

import {
  Creators as InterfaceCreators,
} from '../../stores/ducks/interface';

import Container from './Container';
// import Footer from '../footer';

import Colors from '../../utils/colors';

import SEO from '../seo';
import Footer from '../footer';

const { language } = Config;
function Layout({ children }) {
  const [topMenuEnabled, setTopMenuEnabled] = useState(false);
  const {
    interfaceState: {
      loading,
      message = {},
    },
  } = useSelector((state) => state);

  const { clearMessage, toggleLoading, showMessage } = InterfaceCreators;
  const dispatch = useDispatch();

  useEffect(() => {
    if (loading) {
      dispatch(toggleLoading());
    }

    const keys = ['m', 'e', 'n', 'u'];
    const callback = () => {
      setTopMenuEnabled(!topMenuEnabled);

      if (!topMenuEnabled === true) {
        dispatch(showMessage({
          text: 'Menu superior ativado',
          type: 'warning',
          timeout: 2000,
        }));
      }
    };

    adicionarListenerTeclas(keys, callback);
  }, []);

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
        icon={obterElementoAleatorioArray(LoadingLogos)}
      />
      {
        topMenuEnabled && (
          <TopMenu
            menuBorderBottom="none"
            menuItems={NavItems[language?.toUpperCase().replace('-', '_')]}
            menuItemWidth={10}
            unit="rem"
            background={Colors.glass}
            menuDropdownBackground="white"
            menuItemBackground="none"
          />
        )
      }
      {children}
      <Footer />
    </Container>
  );
}

Layout.propTypes = {
  children: element.isRequired,
};

export default Layout;
