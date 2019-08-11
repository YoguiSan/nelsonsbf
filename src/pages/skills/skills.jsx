import React from 'react';
import {
  Container,
  Row,
  Col,
  ProgressBar,
} from 'react-bootstrap';

import ScreenIcon from '../../assets/img/screen.svg';
import ServerIcon from '../../assets/img/server.svg';
import GraphicsIcon from '../../assets/img/paintbrush.svg';

import './skills.scss';

const skillsList = require('./skills.json');

function sort(input) {
  const inputComponent = [];
  for (let i = 0; i < input.length; i += 1) {
    let variant;
    if (input[i].level < 50) variant = 'danger';
    else if (input[i].level < 70) variant = 'warning';
    else if (input[i].level >= 70) variant = 'success';

    inputComponent[i] = (
      <section>
        <h4>
          {input[i].name}
        </h4>
        <ProgressBar
          now={input[i].level}
          variant={variant}
        />
      </section>
    );
  }
  return inputComponent;
}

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

  const frontendComponent = sort(frontend);
  const backendComponent = sort(backend);
  const graphicsComponent = sort(graphics);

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

        <article id="graphics-container">
        <h2>
          <img alt="" className="icon" src={GraphicsIcon} />
          Gráficos
        </h2>
          <Row>
            <Col
              xs={12}
              sm={12}
              md={6}
            >
              {graphicsComponent}
            </Col>
          </Row>
        </article>
      </Container>
    </main>
  );
};

export default Skills;
