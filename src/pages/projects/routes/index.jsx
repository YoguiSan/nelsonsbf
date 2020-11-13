import React from 'react';
import {
  Switch,
  Route,
} from 'react-router-dom';

import Web from '../web/web.jsx';

const Routes = () => (
  <Switch>
    <Route path="/projects" component={null} />
    <Route exact path="/projects/web" component={Web} />
    <Route exact path="/projects/music" component={null} />
  </Switch>
);

export default Routes;
