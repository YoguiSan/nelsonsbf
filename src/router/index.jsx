import React from 'react';
import { Router } from '@reach/router';
import { useDispatch, useSelector } from 'react-redux';
// import PropTypes from 'prop-types';
// import { Spinner, Modal, Toast } from 'react-bootstrap';

import {
  Loader,
  // Message,
} from 'pure-ui';

/*
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';

import {
  faCheck,
  faTimes,
  faExclamation,
} from '@fortawesome/free-solid-svg-icons';
*/

// import { Creators as InterfaceCreators } from '../stores/ducks/interface';

import Container from './Container';

import Main from '../pages/main';
/*
import Experiences from '../pages/experiences';
import ProjectsRoutes from '../pages/projects/routes';
import Skills from '../pages/skills';
import Contact from '../pages/contact';
import DependenciesList from '../pages/dependencies-list';
*/

function Routes() {
  /*
  const {
    interfaceState: {
      loading,
      // message = {},
    },
  } = useSelector((state) => state);
  */

  /*
  const dispatch = useDispatch();

  const {
    saveAccess,
    toggleLoading,
    clearMessage,
  } = InterfaceCreators;
  */

  /*
  const { location = {} } = window;

  const { pathname: url } = location;
  */

  /*
  useEffect(() => {
    if (loading) {
      dispatch(toggleLoading({ loading: false }));
    }
  }, [loading]);
  */

  /*
  useEffect(() => {
    dispatch(saveAccess({ url }));
  }, [url]);
  */

  // const { text, messageType = 'warning', timeout } = message;

  // const showToast = text && timeout;

  return (
    <Container id="main-router-container">
      {/*
      <Loader
        open={loading}
        random
      />
      <Message
        text={text}
        type={messageType}
        timeout={timeout}
      />
      */}
      <Router basepath="/">
        {/*
        <Main path="/" />
        <Skills path="/skills" />
        <Experiences path="/experiences" />
        <ProjectsRoutes path="/projects" />
        <Contact path="/contact" />
        <DependnciesList path="/dependencies-list" />
        */}
      </Router>
    </Container>
  );
}

Routes.propTypes = {

};

export default Routes;
