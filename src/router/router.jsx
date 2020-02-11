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

import Main from '../pages/main/main.jsx';
import Experiences from '../pages/experiences/experiences.jsx';
import ProjectsRoutes from '../pages/projects/routes/routes';
import Skills from '../pages/skills/skills.jsx';
import Contact from '../pages/contact/contact.jsx';
// import { saveAccess } from '../stores/sagas/interface-sagas';


const Routes = (props) => {
  const {
    saveAccess,
  } = props;

  saveAccess({ url: window.location });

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

const mapDispatchToProps = dispatch => bindActionCreators({
  ...interfaceActions,
}, dispatch);

export default connect(null, mapDispatchToProps)(Routes);
