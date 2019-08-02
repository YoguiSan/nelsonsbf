import React from 'react';
import {
  Button,
  Card,
  Carousel,
  Container,
  Col,
  Row,
} from 'react-bootstrap';
import { connect } from 'react-redux';

import { changeViewmode } from '../../stores/actions/interface-actions';

import './experiences.scss';

const experiencesList = require('./experiences.json');

const Experiences = (props) => {
  const {
    interface: {
      selectedDisplay,
    },
  } = props;

  let render;

  const experiences = [];

  for (let i = 0; i < experiencesList.length; i += 1) {
    let logo;
    if (experiencesList[i].externalLogo) {
      logo = experiencesList[i].logoUrl;
    } else {
      logo = require(`../../assets/img/${
        experiencesList[i].logoUrl
        ? `company-logos/${experiencesList[i].logoUrl}`
        : 'no-image.ashx'
      }`);
    }
    const period = `${
      experiencesList[i].startDate.replace('-', '/')} a ${
      experiencesList[i].endDate
        ? experiencesList[i].endDate.replace('-', '/')
        : 'atualmente'
    }`;
    if (selectedDisplay.experiences === 'carousel') {
      experiences[i] = (
        <Carousel.Item>
          <img
            className="d-block w-100"
            alt=""
            src={logo}
          />
          <Carousel.Caption
            className="text-light"
          >
            <h3>{experiencesList[i].companyName}</h3>
            <p>
              {period}
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      );
    } else if (selectedDisplay.experiences === 'cards') {
      experiences[i] = (
        <Card>
          <Card.Img src={logo} />
          <Card.Body>
            <Card.Title>
              {experiencesList[i].companyName}
            </Card.Title>
            <Card.Subtitle>
              {period}
            </Card.Subtitle>
            <Card.Text>
              
            </Card.Text>
          </Card.Body>
        </Card>
      );
    }
  }

  return (
    <main>
      <Container>
        <Row className="d-flex justify-content-center">
          <Col>
            <Button
              active={
                selectedDisplay.experiences === 'carousel'
                  || false
              }
              onClick={() => changeViewmode('experiences', 'carousel')}
            >
              Visualização em carrossel
            </Button>

            <Button
              active={
                selectedDisplay.experiences === 'cards'
                  || false
              }
              onClick={() => changeViewmode('experiences', 'cards')}
            >
              Visualização em cards
            </Button>
          </Col>
        </Row>
        <Row className="d-flex justify-content-center">
          <Col
            sm={12}
            md={8}
          >
            {selectedDisplay.experiences === 'carousel'
              ? (
                <Carousel
                  keyboard
                  fade
                  pauseOnHover
                  touch
                >
                  {experiences}
                </Carousel>
              )
              : experiences
            }
          </Col>
        </Row>
      </Container>
    </main>
  );
};

const mapStateToProps = state => ({
  interface: state.interfaceState,
});

export default connect(mapStateToProps)(Experiences);
