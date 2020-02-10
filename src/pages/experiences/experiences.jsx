import React from 'react';
import {
  Accordion,
  Button,
  Card,
  Carousel,
  Container,
  Col,
  Row,
} from 'react-bootstrap';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';

import { Creators as interfaceActions } from '../../stores/reducers/interface-reducers';

// import { changeViewmode } from '../../stores/actions/interface-actions';
// import { changeViewmode } from '../../stores/reducers/interface-reducers';

import './experiences.scss';

const experiencesList = require('./experiences.json');

const Experiences = (props) => {
  const {
    interface: {
      selectedDisplay,
    },
    changeViewmode,
  } = props;

  let experiences = [];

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
        <Carousel.Item className="w-100">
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
            <Accordion>
              <Card>
                <Accordion.Toggle as={Button} variant="link" eventKey="0">
                  Ver detalhes
                </Accordion.Toggle>
                <Accordion.Collapse eventKey="0">
                  <Card.Body>
                    {experiencesList[i].jobDescription}
                  </Card.Body>
                </Accordion.Collapse>

              </Card>
            </Accordion>
          </Carousel.Caption>
        </Carousel.Item>
      );
    } else if (selectedDisplay.experiences === 'cards') {
      experiences[i] = (
        <Card
          className="col-sm-12 col-md-4"
        >
          <Card.Img src={logo} />
          <Card.Body>
            <Card.Title>
              {experiencesList[i].companyName}
            </Card.Title>
            <Card.Subtitle>
              {period}
            </Card.Subtitle>
            <Card.Text>
              {experiencesList[i].jobDescription}
            </Card.Text>
          </Card.Body>
        </Card>
      );
    }
  }

  experiences = experiences.reverse();

  return (
    <main>
      <Container>
        <Row>
          <Col className="d-flex justify-content-center">
            <Button
              active={
                selectedDisplay.experiences === 'carousel'
                  || false
              }
              variant={
                selectedDisplay.experiences !== 'carousel'
                  ? 'outline-secondary'
                  : 'primary'
              }
              // onClick={() => changeViewmode('experiences', 'carousel')}
              onClick={() => changeViewmode({ target: 'experiences', value: 'carousel' })}
            >
              Visualização em carrossel
            </Button>

            <Button
              active={
                selectedDisplay.experiences === 'cards'
                  || false
              }
              variant={
                selectedDisplay.experiences !== 'cards'
                  ? 'outline-secondary'
                  : 'primary'
              }
              onClick={() => changeViewmode({ target: 'experiences', value: 'cards' })}
            >
              Visualização em cards
            </Button>
          </Col>
        </Row>
        <Row className="d-flex justify-content-center">
          <Col
            sm={12}
            md={8}
            className="d-flex flex-wrap justify-content-between"
          >
            {selectedDisplay.experiences === 'carousel'
              ? (
                <Carousel
                  keyboard
                  fade
                  pauseOnHover
                  touch
                  className="w-100"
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

Experiences.propTypes = {
  interface: PropTypes.shape({
    selectedDisplay: PropTypes.string.isRequired,
  }).isRequired,
};

const mapStateToProps = state => ({
  interface: state.interfaceState,
});

const mapDispatchToProps = dispatch => bindActionCreators({
  ...interfaceActions,
}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Experiences);
