import React from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';

import { Creators as interfaceActions } from '../stores/ducks/interface';

import Main from '../pages/main';
import Experiences from '../pages/experiences';
import ProjectsRoutes from '../pages/projects/routes';
import Skills from '../pages/skills';
import Contact from '../pages/contact';

const Routes = (props) => {
  const {
    saveAccess,
    interface: {

    },
  } = props;

  // saveAccess({ url: window.location });

  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Main} />
        <Route path="/experiences" component={Experiences} />
        <Route path="/projects" component={ProjectsRoutes} />
        <Route path="/skills" component={Skills} />
        <Route path="/contact" component={Contact} />
      </Switch>
    </Router>
  );
};

Routes.propTypes = {
  saveAccess: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  interface: state.interfaceState,
});

const mapDispatchToProps = dispatch => bindActionCreators({
  ...interfaceActions,
}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Routes);
