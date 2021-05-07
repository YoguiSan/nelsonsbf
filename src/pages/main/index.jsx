import React from 'react';
// import { NavLink } from 'react-router-dom';
import { Link } from '@reach/router';
import {
  Container,
  Col,
  Row,
} from 'react-bootstrap';

// import ProfilePic from '../../assets/img/me.jpg';
import ProfilePic from '../../assets/img/me-squared.jpg';
import WorkingMan from '../../assets/img/man-desk-job-DESKJOB0917.jpg';
import Graphs from '../../assets/img/laptop-graphs.jpg';

import './index.scss';

const Main = () => (
  <main>
    <Container>
      <Row>
        <Col xs="12" md="8" lg="8">
          <figure id="profile-pic">
            <img
              alt="Nelson Salles de Barros Filho"
              src={ProfilePic}
            />
          </figure>
        </Col>

        <Col xs="12" md="4" lg="4">
          <Link
            to="/experiences"
          >
            <figure>
              <img
                alt="Experiências profissionais"
                src={WorkingMan}
              />
              <figcaption>Experiências profissionais</figcaption>
            </figure>
          </Link>

          <Link
            to="/skills"
          >
            <figure>
              <img
                alt="Habilidades e competências"
                src={Graphs}
              />
              <figcaption>Habilidades e competências</figcaption>
            </figure>
          </Link>
        </Col>
      </Row>
    </Container>
  </main>
);

export default Main;
