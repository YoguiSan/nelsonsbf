import {
  arrayOf,
  node,
  shape,
  string,
} from 'prop-types';
import React from 'react';
import {
  Col, Row,
  Carousel,
  Accordion,
  Card,
  Button,
  Container,
} from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';

import DefaultImage from '../../assets/img/no-image.jpg';

import { Creators } from '../../stores/ducks/interface';

const CarouselCardDisplay = ({
  list,
  target,
}) => {
  const display = [];

  const { selectedDisplay } = useSelector(state => state.interfaceState);
  const dispatch = useDispatch();
  const { changeViewmode } = Creators;

  list.map(({
    logo,
    name,
    description,
    period,
    url,
  }) => {
    if (!logo) {
      logo = DefaultImage;
    } else {
      logo = logo.default;
    }

    if (selectedDisplay[target] === 'carousel') {
      display.push(
        <Carousel.Item className="w-100">
          <img
            className="d-block w-100"
            alt={name}
            src={logo}
          />
          <Carousel.Caption
            className="text-light"
          >
            <h3>
              {url
                ? (
                  <a href={url}>{name}</a>
                )
                : name
            }
            </h3>
            {period && (
              <p>
                {period}
              </p>
            )}
            <Accordion>
              <Card>
                <Accordion.Toggle as={Button} variant="link" eventKey="0">
                  Ver detalhes
                </Accordion.Toggle>
                <Accordion.Collapse eventKey="0">
                  <Card.Body>
                    {description}
                  </Card.Body>
                </Accordion.Collapse>
              </Card>
            </Accordion>
          </Carousel.Caption>
        </Carousel.Item>,
      );
    } else if (selectedDisplay[target] === 'cards') {
      display.push(
        <Card
          className="col-sm-12 col-md-4"
        >
          <Card.Img src={logo} />
          <Card.Body>
            <Card.Title>
              {url
                ? (
                  <a href={url}>{name}</a>
                )
                : name
              }
            </Card.Title>
            <Card.Subtitle>
              {period}
            </Card.Subtitle>
            <Card.Text>
              {description}
            </Card.Text>
          </Card.Body>
        </Card>,
      );
    }
    return display;
  });

  return (
    <Container className="carousel-card-container">
      <Row>
        <Col className="d-flex justify-content-center">
          <Button
            active={
              selectedDisplay[target] === 'carousel'
                || false
            }
            variant={
              selectedDisplay[target] !== 'carousel'
                ? 'outline-secondary'
                : 'primary'
            }
            onClick={() => dispatch(changeViewmode({ target, value: 'carousel' }))}
          >
            Visualização em carrossel
          </Button>

          <Button
            active={
              selectedDisplay[target] === 'cards'
                || false
            }
            variant={
              selectedDisplay[target] !== 'cards'
                ? 'outline-secondary'
                : 'primary'
            }
            onClick={() => dispatch(changeViewmode({ target, value: 'cards' }))}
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
          {
            selectedDisplay[target] === 'carousel'
              ? (
                <Carousel
                  keyboard
                  fade
                  pauseOnHover
                  touch
                  className="w-100"
                >
                  {display}
                </Carousel>
              )
              : display
          }
        </Col>
      </Row>
    </Container>
  );
};

CarouselCardDisplay.defaultProps = {};

CarouselCardDisplay.propTypes = {
  list: arrayOf(shape({
    description: string,
    period: string,
    name: string,
    logo: node,
  })).isRequired,
  target: string.isRequired,
};

export default CarouselCardDisplay;
