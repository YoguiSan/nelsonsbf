import React from 'react';

import {
  Container,
  Col,
  Row,
} from 'react-bootstrap';

import ProfilePic from '../../assets/img/me.jpg';
import ReactLogo from '../../assets/img/React.js_logo-512.png';
import WorkingMan from '../../assets/img/man-desk-job-DESKJOB0917.jpg';

import './main.scss';

const Main = () => (
  <main>
    <Container>
      <Row>
        <Col xs="12" md="8" lg="8">
          <figure id="profile-pic">
            <div className="wrapper">
              <img
                alt="Nelson Salles de Barros Filho"
                className="top-pic"
                src={ProfilePic}
              />
              <img
                alt="Logo React"
                className="background-pic"
                src={ReactLogo}
              />
            </div>
          </figure>
        </Col>
        <Col xs="12" md="4" lg="4">
          <figure>
            <img
              alt="Experiências profissionais"
              src={WorkingMan}
            />
            <figcaption>Experiências profissionais</figcaption>
          </figure>
        </Col>
      </Row>
    </Container>
  </main>
);

export default Main;
