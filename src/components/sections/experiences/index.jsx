import React from 'react';
import {
  Grid,
  Row,
  Column,
  Title,
} from 'pure-ui-react';
import PropTypes from 'prop-types';

import Container from './Container';
import CarouselCardDisplay from '../../CarouselCardDisplay';

import experiencesList from './experiences.json';
import { SectionPropTypes } from '../assets/json';

const Experiences = ({
  id,
  focused,
  background,
}) => {
  let experiences = [];

  for (let i = 0; i < experiencesList.length; i += 1) {
    let logo;
    if (experiencesList[i].externalLogo) {
      logo = experiencesList[i].logoUrl;
    } else {
      logo = require(`../../../assets/img/${
        experiencesList[i].logoUrl
          ? `company-logos/${experiencesList[i].logoUrl}`
          : 'no-image.jpg'
      }`);
    }
    const period = `${
      experiencesList[i].startDate.replace('-', '/')} a ${
      experiencesList[i].endDate
        ? experiencesList[i].endDate.replace('-', '/')
        : 'atualmente'
    }`;

    experiences[i] = {
      name: experiencesList[i].companyName,
      description: experiencesList[i].jobDescription,
      period,
      logo,
    };
  }

  experiences = experiences.reverse();

  return (
    <Container
      id={id}
      focused={focused}
      background={background}
    >
      <Grid>
        <Row>
          <Column extraSmall={12}>
            <Title
              type="h2"
              text="Experiências profissionais"
            />
          </Column>
        </Row>
        <Row>
          <Column
            extraSmall={12}
          >
            <CarouselCardDisplay
              list={experiences}
              target="experiences"
              classes={['fixed-height']}
            />
          </Column>
        </Row>
      </Grid>
    </Container>
  );
};

Experiences.propTypes = {
  ...SectionPropTypes,
  interface: PropTypes.shape({
    selectedDisplay: PropTypes.string.isRequired,
  }).isRequired,
};

export default Experiences;
