import {
  arrayOf,
  node,
  shape,
  string,
} from 'prop-types';
import React from 'react';
/*
import {
  Col, Row,
  Carousel,
  Accordion,
  Card,
  Button,
  Container,
} from 'react-bootstrap';
*/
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
      display.push();
    } else if (selectedDisplay[target] === 'cards') {
      display.push();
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
                null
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
