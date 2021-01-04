import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// import PropTypes from 'prop-types';
import { Spinner, Modal, Toast } from 'react-bootstrap';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';

import { Creators as InterfaceCreators } from '../stores/ducks/interface';

import Main from '../pages/main';
import Experiences from '../pages/experiences';
import ProjectsRoutes from '../pages/projects/routes';
import Skills from '../pages/skills';
import Contact from '../pages/contact';
import NotFound from '../pages/404';

import './index.scss';

const Routes = (props) => {
  const {
    interfaceState: {
      loading,
      message = {},
    },
  } = useSelector(state => state);

  const dispatch = useDispatch();

  const {
    saveAccess,
    toggleLoading,
    clearMessage,
  } = InterfaceCreators;

  const { history = {} } = props;

  const { location = {} } = history;

  const { pathname } = location;

  useEffect(() => {
    if (loading) {
      dispatch(toggleLoading({ loading: false }));
    }
  }, []);

  useEffect(() => {
    dispatch(saveAccess({ url: pathname }));
  }, [pathname]);

  const randomLoader = Math.random();

  const { text, type = 'warning', timeout } = message;

  const showToast = text && timeout;

  return (
    <Router>
      <Modal
        id="modal-loading"
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        show={loading}
      >
        <Modal.Body>
          <Spinner animation={randomLoader > 0.5 ? 'border' : 'grow'} role="status" />
        </Modal.Body>
      </Modal>
      <Toast
        id="toast-messages"
        show={showToast || false}
        delay={timeout}
        onClose={() => dispatch(clearMessage())}
        autohide
      >
        <Toast.Header>
          {
            (type === 'success' && (
              <>
                <Icon
                  icon="check"
                />
                Sucesso
              </>
            ))
            || (type === 'warning' && (
              <>
                <Icon
                  icon="exclamation"
                />
                Alerta
              </>
            ))
            || (type === 'error' && (
              <>
                <Icon
                  icon="times"
                />
                Erro
              </>
            ))
          }
        </Toast.Header>
        <Toast.Body>
          {text}
        </Toast.Body>
      </Toast>
      )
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

};

export default Routes;
