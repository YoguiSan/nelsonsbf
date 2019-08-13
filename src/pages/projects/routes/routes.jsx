import React from 'react';
import {
  Switch,
  Route,
} from 'react-router-dom';

import Web from '../web/web.jsx';

const Routes = () => (
  <Switch>
    <Route path="/projects" component={null} />
    <Route path="/projects/web" component={Web} />
    <Route path="/projects/music" component={null} />
  </Switch>
);

export default Routes;
