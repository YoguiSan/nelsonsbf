import React from 'react';

import {
  Grid,
  Row,
  Column,
  Card,
  Carousel,
  Button,
} from 'pure-ui-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  arrayOf,
  node,
  shape,
  string,
} from 'prop-types';

import Container from './Container';

import DefaultImage from '../../assets/img/no-image.jpg';

import { Creators } from '../../stores/ducks/interface';

const CarouselCardDisplay = ({
  list,
  target,
  classes = [],
}) => {
  const display = [];

  const { selectedDisplay } = useSelector((state) => state.interfaceState);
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
      display.push({
        src: logo,
        alt: name,
        caption: `${name}${period ? ` - ${period}` : ''}`,
      });
    } else if (selectedDisplay[target] === 'cards') {
      display.push({
        image: logo,
        imageAlt: name,
        title: url ? (
          <a href={url}>{name}</a>
        ) : name,
        subtitle: period,
        text: description,
      });
    }

    return display;
  });

  return (
    <Container>
      <Grid
        narrow
        condensed
      >
        <Row
          narrow
          condensed
        >
          <Column
            justifyContent="center"
            narrow
            condensed
          >
            <Button
              active={
                selectedDisplay[target] === 'carousel'
                  || false
              }
              variant={
                selectedDisplay[target] !== 'carousel'
                  ? 'outlined'
                  : 'primary'
              }
              color={
                selectedDisplay[target] !== 'carousel'
                  ? 'gray'
                  : 'primary'
              }
              fontColor={
                selectedDisplay[target] !== 'carousel'
                  ? 'gray'
                  : 'white'
              }
              onClick={() => dispatch(changeViewmode({ target, value: 'carousel' }))}
              text="Visualização em carrossel"
            />

            <Button
              active={
                selectedDisplay[target] === 'cards'
                  || false
              }
              variant={
                selectedDisplay[target] !== 'cards'
                  ? 'outlined'
                  : 'primary'
              }
              color={
                selectedDisplay[target] !== 'cards'
                  ? 'white'
                  : 'primary'
              }
              fontColor={
                selectedDisplay[target] !== 'cards'
                  ? 'gray'
                  : 'white'
              }
              onClick={() => dispatch(changeViewmode({ target, value: 'cards' }))}
              text="Visualização em cards"
            />
          </Column>
        </Row>
        <Row
          narrow
          condensed
        >
          <Column
            small={12}
            medium={8}
            narrow
            condensed
          >
            {
              (selectedDisplay[target] === 'carousel'
                && (
                  <Carousel images={display} />
                ))
                || (selectedDisplay[target] === 'cards' && (
                  <Row condensed narrow>
                    {display.map((card) => (
                      <Column
                        extraSmall={12}
                        medium={4}
                      >
                        <Card
                          classes={[
                            ...classes,
                          ]}
                          {...card}
                        />
                      </Column>
                    ))}
                  </Row>
                ))
            }
          </Column>
        </Row>
      </Grid>
    </Container>
  );
};

CarouselCardDisplay.defaultProps = {
  classes: [],
};

CarouselCardDisplay.propTypes = {
  list: arrayOf(shape({
    description: string,
    period: string,
    name: string,
    logo: node,
  })).isRequired,
  target: string.isRequired,
  classes: arrayOf(string),
};

export default CarouselCardDisplay;
