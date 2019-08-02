import React from 'react';
import {
  Carousel,
  Container,
  Col,
  Row,
} from 'react-bootstrap';
import { connect } from 'react-redux';

import './experiences.scss';

const experiencesList = require('./experiences.json');


const Experiences = (props) => {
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
    experiences[i] = (
      <Carousel.Item>
        <img
          className="d-block w-100"
          alt=""
          src={logo}
        />
        <Carousel.Caption
          // className="bg-dark text-white"
          className="text-light"
        >
          <h3>{experiencesList[i].companyName}</h3>
          <p>
            {`${experiencesList[i].startDate.replace('-', '/')} a ${
              experiencesList[i].endDate ? experiencesList[i].endDate.replace('-', '/') : 'atualmente'}`
            }
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    );
  }

  return (
    <main>
      <Container>
        <Row className="d-flex justify-content-center">
          <Col
            sm={12}
            md={8}
          >
            {experiences
              ? (
                <Carousel
                  keyboard
                  fade
                  pauseOnHover
                  touch
                >
                  {experiences}
                </Carousel>
              ) : null}
          </Col>
        </Row>
      </Container>
    </main>
  );
};

const mapStateToProps = state => ({
  interface: state.interface,
});

export default connect(mapStateToProps)(Experiences);
