import React from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';

import Main from '../pages/main/main.jsx';
import Experiences from '../pages/experiences/experiences.jsx';

const Routes = () => (
  <Router>
    <Switch>
      <Route exact path="/" component={Main} />
      <Route path="/experiences" component={Experiences} />
    </Switch>
  </Router>
);

export default Routes;
