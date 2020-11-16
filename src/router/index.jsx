import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';

import { Creators as InterfaceCreators } from '../stores/ducks/interface';

import Main from '../pages/main';
import Experiences from '../pages/experiences';
import ProjectsRoutes from '../pages/projects/routes';
import Skills from '../pages/skills';
import Contact from '../pages/contact';
import NotFound from '../pages/404';

const Routes = (props) => {
  const reduxState = useSelector(state => state);

  const dispatch = useDispatch();

  const {
    saveAccess,
  } = InterfaceCreators;

  const { history = {} } = props;

  const { location = {} } = history;

  const { pathname } = location;

  useEffect(() => {
    console.log(`Navegando para ${pathname}`);
  }, [pathname]);

  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Main} />
        <Route exact path="/experiences" component={Experiences} />
        <Route exact path="/projects" component={ProjectsRoutes} />
        <Route exact path="/skills" component={Skills} />
        <Route exact path="/contact" component={Contact} />
        <Route path="/" component={NotFound} />
      </Switch>
    </Router>
  );
};

Routes.propTypes = {
  saveAccess: PropTypes.func.isRequired,
};

export default Routes;
