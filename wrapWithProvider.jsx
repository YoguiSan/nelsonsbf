import { element as reactElement } from 'prop-types';
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

// import ErrorBoundary from 'react-error-boundary';
import Layout from './src/components/Layout';
// import FallbackComponent from './src/components/fallback-component';

import createStore, { runPersistor } from './src/stores';

import GlobalStyle from './GlobalStyles';

const Wrapper = ({ element }) => {
  const isBrowser = typeof window !== 'undefined';

  let Store;
  let Persistor;

  if (isBrowser) {
    Store = createStore();
    Persistor = runPersistor(Store);
  }

  return (
    <>
      <GlobalStyle />
      {
        Store && Persistor
          ? (
            <Provider store={Store}>
              <PersistGate loading={null} persistor={Persistor}>
                <Layout>
                  {element}
                </Layout>
              </PersistGate>
            </Provider>
          )
          : (
            <div id="store-loader">
              <span id="store-loader-sweeper" />
              <h1>Store e Persistor iniciando...</h1>
            </div>
          )
      }
    </>
  );
};

Wrapper.propTypes = {
  element: reactElement.isRequired,
};

export default Wrapper;
