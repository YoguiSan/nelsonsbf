import React from 'react';
import {
  Switch,
  Route,
} from 'react-router-dom';

import Web from '../web';
import NotFound from '../../404';

const Routes = () => (
  <Switch>
    <Route exact path="/projects/web" component={Web} />
    <Route path="/" component={NotFound} />
  </Switch>
);

export default Routes;
