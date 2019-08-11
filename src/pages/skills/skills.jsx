import React from 'react';
import {
  Container,
  Row,
  Col,
  ProgressBar,
} from 'react-bootstrap';

import ScreenIcon from '../../assets/img/screen.svg';
import ServerIcon from '../../assets/img/server.svg';

import './skills.scss';

const skillsList = require('./skills.json');

const Skills = () => {
  const {
    0: {
      web: {
        frontend,
        backend,
      },
    },
    1: {
      graphics,
    },
  } = skillsList;

  let frontendComponent = [];
  let backendComponent = [];

  for (let i = 0; i < frontend.length; i += 1) {
    let variant;
    if (frontend[i].level < 50) variant = 'danger';
    else if (frontend[i].level < 70) variant = 'warning';
    else if (frontend[i].level >= 70) variant = 'success';

    frontendComponent[i] = (
      <section>
        <h4>
          {frontend[i].name}
        </h4>
        <ProgressBar
          now={frontend[i].level}
          variant={variant}
        />
      </section>
    );
  }

  for (let i = 0; i < backend.length; i += 1) {
    let variant;

    if (backend[i].level < 50) variant = 'danger';
    else if (backend[i].level < 70) variant = 'warning';
    else if (backend[i].level >= 70) variant = 'success';

    backendComponent[i] = (
      <section>
        <h4>
          {backend[i].name}
        </h4>
        <ProgressBar
          now={backend[i].level}
          variant={variant}
        />
      </section>
    );
  }

  return (
    <main>
      <Container>
        <article id="web-container">
          <h2>Web</h2>
          <Row>
            <Col
              xs={12}
              sm={12}
              md={6}
            >
              <h3>
                <span>
                  <img alt="" className="icon" src={ScreenIcon} />
                </span>
                Frontend
              </h3>
              {frontendComponent}
            </Col>
            <Col
              xs={12}
              sm={12}
              md={6}
            >
              <h3>
                <span>
                  <img alt="" className="icon" src={ServerIcon} />
                </span>
                Backend
              </h3>
              {backendComponent}
            </Col>
          </Row>
        </article>
      </Container>
    </main>
  );
};

export default Skills;
