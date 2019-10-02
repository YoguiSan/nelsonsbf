import React from 'react';

import TechnologiesList from '../technologies-list/technologies-list.jsx';

import './footer.scss';
import { connect } from 'react-redux';

const Footer = (props) => {
  const {
    interface: {
      selectedDisplay: {
        theme,
      },
    },
  } = props;
  
  return (
    <footer className={theme}>
      <TechnologiesList />
    </footer>
  );
}

const mapStateToProps = state => ({
  interface: state.interfaceState,
});

export default connect(mapStateToProps)(Footer);
