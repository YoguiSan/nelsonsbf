import React from 'react';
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

const Routes = () => {
  const reduxState = useSelector(state => state);

  const dispatch = useDispatch();

  const {
    saveAccess,
  } = InterfaceCreators;

  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Main} />
        <Route exact path="/experiences" component={Experiences} />
        <Route exact path="/projects" component={ProjectsRoutes} />
        <Route exact path="/skills" component={Skills} />
        <Route exact path="/contact" component={Contact} />
        <Route exact path="/404" component={NotFound} />
        <Route exact path="/">
          <Redirect to="/404" />
        </Route>
      </Switch>
    </Router>
  );
};

Routes.propTypes = {
  saveAccess: PropTypes.func.isRequired,
};

/*
const mapStateToProps = state => ({
  interface: state.interfaceState,
});

const mapDispatchToProps = dispatch => bindActionCreators({
  ...interfaceCreators,
}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Routes);
*/

export default Routes;
