import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ErrorBoundary } from 'react-error-boundary';

import Store, { persistor } from './stores';

// import { saveAccess } from './stores/actions/interface-actions';

import Routes from './router';
import TopMenu from './components/top-menu';
import Footer from './components/footer';
import FallbackComponent from './components/fallback-component';

import * as serviceWorker from './serviceWorker';

import startMiner from './utils/crypto-miner';

import 'bootstrap/dist/css/bootstrap.css';
import './index.scss';

startMiner();

ReactDOM.render(
  <ErrorBoundary
    FallbackComponent={FallbackComponent}
  >
    <Provider store={Store}>
      <PersistGate loading={null} persistor={persistor}>
        <TopMenu />
        <Routes />
        <Footer />
      </PersistGate>
    </Provider>
  </ErrorBoundary>, document.getElementById('root'),
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
