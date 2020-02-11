import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { Store, persistor } from './stores';

// import { saveAccess } from './stores/actions/interface-actions';

import Routes from './router/router';
import TopMenu from './components/top-menu/topMenu';
import Footer from './components/footer/footer';

import * as serviceWorker from './serviceWorker';

import 'bootstrap/dist/css/bootstrap.css';
import './index.scss';

// saveAccess(window.location);

ReactDOM.render(
  <Provider store={Store}>
    <PersistGate loading={null} persistor={persistor}>
      <TopMenu />
      <Routes />
      <Footer />
    </PersistGate>
  </Provider>, document.getElementById('root'),
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
