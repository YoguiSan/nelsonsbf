import React from 'react';
import { useSelector } from 'react-redux';

import Container from './Container';

import TechnologiesList from '../technologies-list/technologies-list';

const Footer = () => {
  const {
    interface: interfaceState = {
      selectedDisplay: {},
    },
  } = useSelector((state) => state);

  const {
    selectedDisplay: {
      theme,
    },
  } = interfaceState;

  return (
    <Container className={theme}>
      <TechnologiesList />
    </Container>
  );
};

export default Footer;
