import React from 'react';
import ReactDOM from 'react-dom';
import MenuTop from './ui/menuTop';
import Content from './ui/content';
import './sass/index.scss';
import './sass/menus.scss';

ReactDOM.render(
  <div>
    <MenuTop />
    <Content page={location.hash} />
  </div>,
  document.getElementById('root'),
);
