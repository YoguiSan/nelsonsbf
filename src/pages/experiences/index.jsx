import React from 'react';
import PropTypes from 'prop-types';

import Container from './Container';
import Layout from '../../components/Layout';
import CarouselCardDisplay from '../../components/CarouselCardDisplay';

import experiencesList from './experiences.json';

const Experiences = () => {
  let experiences = [];

  for (let i = 0; i < experiencesList.length; i += 1) {
    let logo;
    if (experiencesList[i].externalLogo) {
      logo = experiencesList[i].logoUrl;
    } else {
      logo = require(`../../assets/img/${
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
    <Layout>
      <Container id="experiences">
        <CarouselCardDisplay
          list={experiences}
          target="experiences"
        />
      </Container>
    </Layout>
  );
};

Experiences.propTypes = {
  interface: PropTypes.shape({
    selectedDisplay: PropTypes.string.isRequired,
  }).isRequired,
};

export default Experiences;
