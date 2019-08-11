import React from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';

import Main from '../pages/main/main.jsx';
import Experiences from '../pages/experiences/experiences.jsx';
import ProjectsRoutes from '../pages/projects/routes/routes.jsx';
import Skills from '../pages/skills/skills.jsx';

const Routes = () => (
  <Router>
    <Switch>
      <Route exact path="/" component={Main} />
      <Route path="/experiences" component={Experiences} />
      <Route path="/projects" component={ProjectsRoutes} />
      <Route path="/skills" component={Skills} />
    </Switch>
  </Router>
);

export default Routes;
