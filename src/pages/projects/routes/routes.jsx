import React from 'react';
import {
  Switch,
  Route,
} from 'react-router-dom';

const Routes = () => (
  <Switch>
    <Route path="/projects" component={null} />
    <Route path="/projects/web" component={null} />
    <Route path="/projects/music" component={null} />
  </Switch>
);

export default Routes;
