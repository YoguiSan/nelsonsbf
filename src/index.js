import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';

import Store from './stores';

import Routes from './router/router.jsx';
import TopMenu from './components/top-menu/topMenu.jsx';
import Footer from './components/footer/footer.jsx';

import * as serviceWorker from './serviceWorker';

import 'bootstrap/dist/css/bootstrap.css';
import './index.scss';

ReactDOM.render (
  <Provider store={Store}>
    <TopMenu />
    <Routes />
    <Footer />
  </Provider>, document.getElementById('root'),
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
